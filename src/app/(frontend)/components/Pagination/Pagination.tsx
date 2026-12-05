import Link from "next/link";
import "./Pagination.css";

export function getPage(value: string | string[] | undefined) {
  return typeof value === "string" ? Number(value) : 1;
}

type PaginationProps = {
  page: number;
  totalPages: number;
  pathname: string;
  sort?: string;
};

export default function Pagination({ page, totalPages, pathname, sort }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  const href = (page: number) => {
    const params = new URLSearchParams({ page: String(page) });
    if (sort) params.set("sort", sort);
    return `${pathname}?${params}`;
  };

  return (
    <nav className="pagination" aria-label="Pagination">
      {page > 1 ? <Link href={href(page - 1)} rel="prev">Previous</Link> : <span aria-disabled="true">Previous</span>}
      <div className="pagination-pages">
        {pages.map(number => number === page
          ? <span key={number} aria-current="page" aria-label={`Page ${number}`}>{number}</span>
          : <Link key={number} href={href(number)} aria-label={`Page ${number}`}>{number}</Link>
        )}
      </div>
      {page < totalPages ? <Link href={href(page + 1)} rel="next">Next</Link> : <span aria-disabled="true">Next</span>}
    </nav>
  );
}
