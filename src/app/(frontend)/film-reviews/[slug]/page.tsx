import Gallery from "../../components/Gallery/Gallery";
import { RichText } from "@payloadcms/richtext-lexical/react";
import config from "@payload-config";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import type { Actor, Director, Media, User } from "@/payload-types";
import "./page.css";

export default async function ReviewPage({ params }: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "reviews",
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
    populate: { users: { name: true, avatar: true } },
  });
  const review = docs[0];
  if (!review) notFound();

  const hero = review.heroPhoto as Media;
  const director = review.director as Director;
  const ageRating = review["age-rating"];
  const rating = review["reivew-rating"];
  const journalist = review.journalist as User;
  const avatar = journalist.avatar as Media;
  const actors = review.actors as Actor[];
  const gallery = (review.gallery ?? []) as Media[];

  return (
    <div className="review-page">
      <div className="review-hero">
        <img src={hero.url!} alt={hero.alt} />
      </div>

      <div className="container">
        <h1 className="review-title">{review.title}</h1>
        <section className="film-facts">
          <dl className="review-page__film-info">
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
              <dd>{review.duration} minutes</dd>
            </div>
            <div>
              <dt>
                <h5>Age rating</h5>
              </dt>
              <dd>{ageRating}</dd>
            </div>
            <div className="cast">
              <dt>
                <h5>Main actors</h5>
              </dt>
              <dd>
                {actors.map((actor) => (
                  <span key={actor.id}>{actor.title}</span>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <section className="review">
          <div>
            <h2 id="review-title">
              {review["review-title"]}{" "}
              <img
                className="review-dice"
                src={`/images/dice-accent/dice-${rating}.png`}
                alt={`Rated ${rating} out of 6`}
                width={36}
                height={36}
              />
            </h2>
            <p className="review-sub">{review["sub-title"]}</p>
          </div>
          <RichText data={review["review-body"]} />
          <div className="journalist">
            <img src={avatar.url!} alt={avatar.alt} width={48} height={48} />
            <h5>By {journalist.name}</h5>
          </div>
        </section>
      </div>

      <Gallery images={gallery} />
    </div>
  );
}
