import "server-only";

import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { getPayload } from "payload";
import config from "@payload-config";

export const reservationCookie = "reservation-token";
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function getReservedFilms() {
  const token = (await cookies()).get(reservationCookie)?.value;
  if (!token) return [];

  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "reservations",
    overrideAccess: true,
    where: { visitorHash: { equals: hashToken(token) } },
    select: { filmNight: true },
    populate: { "film-nights": { title: true, slug: true, "event-date": true } },
    depth: 1,
    pagination: false,
  });
  return docs.flatMap(({ filmNight }) => typeof filmNight === "object" && filmNight ? [filmNight] : []);
}
