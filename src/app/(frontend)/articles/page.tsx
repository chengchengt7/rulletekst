import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import ArticleCard from "../components/ArticleCard/ArticleCard";
import Pagination, { getPage } from "../components/Pagination/Pagination";
import "./page.css";

export const metadata = { title: "Articles | Rulletekst" };

export default async function ArticlesPage({ searchParams }: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const page = getPage((await searchParams).page);
  const payload = await getPayload({ config });
  const { docs: articles, totalPages } = await payload.find({
    collection: "articles",
    sort: ["-publishedAt", "-id"],
    depth: 1,
    limit: 9,
    page,
  });

  if (page > Math.max(1, totalPages)) notFound();

  return (
    <div className="articles-page container">
      <h1>Articles</h1>
      {articles.length ? (
        <div className="articles-grid">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p>
          Our first story is on its way.{" "}
          <Link href="/">Back to the cinema.</Link>
        </p>
      )}
      <Pagination
        page={page}
        totalPages={totalPages}
        pathname="/articles"
      />
    </div>
  );
}
