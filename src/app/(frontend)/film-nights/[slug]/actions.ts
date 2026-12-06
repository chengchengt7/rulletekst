"use server";

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getPayload, ValidationError } from "payload";
import config from "@payload-config";
import { hashToken, reservationCookie } from "@/lib/reservations";

export type ReservationState = {
  error: string;
  success: boolean;
  values?: { name: string; email: string; age: string };
};

const ages: Record<string, number> = { G: 0, PG: 0, "PG-13": 13, R: 17, "NC-17": 18 };

export async function reserveSeat(filmNight: number, _state: ReservationState, form: FormData): Promise<ReservationState> {
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const ageInput = String(form.get("age") ?? "").trim();
  const age = Number(ageInput);
  const fail = (error: string): ReservationState => ({ error, success: false, values: { name, email, age: ageInput } });
  if (!ageInput || !Number.isInteger(age) || age < 0) return fail("Please enter a whole-number age.");

  const payload = await getPayload({ config });
  const film = await payload.findByID({
    collection: "film-nights",
    id: filmNight,
    depth: 0,
    select: { ratingBlock: true },
    disableErrors: true,
  });
  if (!film) return fail("Film night not found.");

  const minAge = ages[film.ratingBlock];
  if (minAge === undefined) return fail("Please contact the host to confirm the age requirement.");
  if (age < minAge) return fail(`*You must be at least ${minAge} to reserve a seat for this film.*`);

  const cookieStore = await cookies();
  const token = cookieStore.get(reservationCookie)?.value || randomBytes(32).toString("hex");
  try {
    await payload.create({
      collection: "reservations",
      overrideAccess: true,
      data: { name, email, age, filmNight, visitorHash: hashToken(token) },
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      if (error.data.errors.some(field => /unique/i.test(field.message))) {
        return fail("*This email is already registered for this film night.*");
      }
      return fail(error.data.errors.map(field => field.message).join(" "));
    }
    return fail("Could not reserve a seat. Please try again.");
  }

  cookieStore.set(reservationCookie, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365,
  });
  revalidatePath("/", "layout");
  return { error: "", success: true };
}
