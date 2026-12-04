import Link from "next/link";
import { Fragment } from "react";
import "./Pagination.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  pathname: string;
  sort?: string;
};

export default function Pagination({ page, totalPages, pathname, sort }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = [...new Set([1, page - 1, page, page + 1, totalPages])]
    .filter(number => number >= 1 && number <= totalPages)
    .sort((a, b) => a - b);

  const href = (page: number) => {
    const params = new URLSearchParams({ page: String(page) });
    if (sort) params.set("sort", sort);
    return `${pathname}?${params}`;
  };

  return (
    <nav className="pagination" aria-label="Pagination">
      {page > 1 ? <Link href={href(page - 1)} rel="prev">Previous</Link> : <span aria-disabled="true">Previous</span>}
      <div className="pagination-pages">
        {pages.map((number, index) => (
          <Fragment key={number}>
            {index > 0 && number - pages[index - 1] > 1 && (
              number - pages[index - 1] === 2
                ? <Link href={href(number - 1)} aria-label={`Page ${number - 1}`}>{number - 1}</Link>
                : <span aria-hidden="true">…</span>
            )}
            {number === page
              ? <span aria-current="page" aria-label={`Page ${number}`}>{number}</span>
              : <Link href={href(number)} aria-label={`Page ${number}`}>{number}</Link>}
          </Fragment>
        ))}
      </div>
      {page < totalPages ? <Link href={href(page + 1)} rel="next">Next</Link> : <span aria-disabled="true">Next</span>}
    </nav>
  );
}
