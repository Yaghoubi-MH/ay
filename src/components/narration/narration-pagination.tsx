import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/pagination/pagination";

interface Props {
  currentPage: number;
  lastPage: number;
  tag?: string;
}

function pageHref(page: number, tag?: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (tag) {
    params.set("tag", tag);
  }
  return `/?${params.toString()}`;
}

function getPageNumbers({ currentPage, lastPage }: Props): (number | "ellipsis")[] {
  if (lastPage <= 9) {
    return Array.from({ length: lastPage }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [1];

  if (currentPage > 3) {
    pages.push("ellipsis");
  }

  const start = Math.max(2, currentPage - 2);
  const end = Math.min(lastPage - 1, currentPage + 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (currentPage < lastPage - 2) {
    pages.push("ellipsis");
  }
  pages.push(lastPage);

  return pages;
}

export default function NarrationPagination({ currentPage, lastPage, tag }: Props) {
  const pages = getPageNumbers({ currentPage, lastPage });
  return (
    <Pagination dir="rtl">
      <PaginationContent className="rounded-sm bg-white p-sm">
        {currentPage > 1 && (
          <PaginationItem>
            <PaginationPrevious href={pageHref(currentPage - 1, tag)}>
              <span>قبلی</span>
            </PaginationPrevious>
          </PaginationItem>
        )}
        {pages.map((page, index) =>
          page === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={`page-${index}`}>
              <PaginationLink href={pageHref(page, tag)} isActive={page === currentPage}>
                {page}
              </PaginationLink>
            </PaginationItem>
          )
        )}
        {currentPage < lastPage && (
          <PaginationItem>
            <PaginationNext href={pageHref(currentPage + 1, tag)}>
              <span>بعدی</span>
            </PaginationNext>
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
