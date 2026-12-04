import { RichText } from "@payloadcms/richtext-lexical/react";
import { getPayload } from "payload";
import { notFound } from "next/navigation";
import config from "@payload-config";
import type { Director, Media } from "@/payload-types";
import ReservationForm from "./ReservationForm";
import { getReservedFilms } from "@/lib/reservations";
import FilmNightCard from "../../components/FilmNightCard/FilmNightCard";
import "./page.css";


export default async function FilmNight({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "film-nights",
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  });
  const filmNight = docs[0];
  if (!filmNight) notFound();
  const [tickets, { docs: otherFilmNights }] = await Promise.all([
    getReservedFilms(),
    payload.find({
      collection: "film-nights",
      where: { id: { not_equals: filmNight.id } },
      sort: "event-date",
      depth: 1,
      limit: 3,
    }),
  ]);

  const hero = filmNight.heroPhoto as Media;
  const director = filmNight.director as Director;
  const rating = filmNight.ratingBlock;
  const eventDate = filmNight["event-date"];
  const dateLabel = eventDate
    ? new Intl.DateTimeFormat("en-US", { weekday: "long", day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Oslo" }).format(new Date(eventDate))
    : null;

  return (
    <div className="film-night">
      <img className="film-night-hero" src={hero.url!} alt={hero.alt} />
      <h1>{filmNight.title}</h1>
      <div className="container">
        <div className="content">
          <dl className="film-night__film-info">
            <div>
              <dt>
                <h5>Director</h5>
              </dt>
              <dd>{director.title}</dd>
            </div>
            <div>
              <dt>
                <h5>Duration</h5>
              </dt>
              <dd>{filmNight.duration} minutes</dd>
            </div>
            <div>
              <dt>
                <h5>Age rating</h5>
              </dt>
              <dd>{rating}</dd>
            </div>
          </dl>
          <RichText data={filmNight.description} />
          <dl className="film-night__facts">
            {eventDate && (
              <div>
                <dt><h5>When</h5></dt>
                <dd><time dateTime={eventDate}>{dateLabel}</time></dd>
              </div>
            )}
            <div>
              <dt>
                <h5>Where</h5>
              </dt>
              <dd>Trondheimsveien 2K, Bygg K, 0560 Oslo</dd>
            </div>
            <div>
              <dt>
                <h5>Agenda</h5>
              </dt>
              <dd>
                18:00 door opens, 18:30 film starts, 22:00 door closes.
              </dd>
            </div>
            <div>
              <dt>
                <h5>Ticket</h5>
              </dt>
              <dd>
                50 kr per person. Your contribution goes towards drinks and
                general maintenance, helping us keep these evenings going.
              </dd>
            </div>
          </dl>
        </div>
        <ReservationForm
          filmNight={filmNight.id}
          title={filmNight.title}
          date={dateLabel}
          reserved={tickets.some(ticket => ticket.id === filmNight.id)}
        />
      </div>
      {otherFilmNights.length > 0 && (
        <section className="other-film-nights" aria-labelledby="other-film-nights-title">
          <div className="container">
            <h3 id="other-film-nights-title">Other film nights</h3>
            <div className="card-grid">
              {otherFilmNights.map((film) => (
                <FilmNightCard key={film.id} filmNight={film} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
