"use client";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { PaginationDemoProps } from "@/types";
import { useSearchParams } from "next/navigation";

export function PaginationDemo({currentPage , totalPages}:PaginationDemoProps) {
  const searchParams = useSearchParams();
  const getPageHref = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    return `?${params.toString()}`;
  };
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  const pages: number[] = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  console.log(pages,"Pages",start,end ,currentPage, "Pages hhdshshdsfsjdfjsgdhf");
  
  return (
    <Pagination>
      <PaginationContent>

        {/* Previous */}
        {/* <PaginationItem>
          <PaginationPrevious
            href={getPageHref(currentPage - 1)}
            aria-disabled={currentPage === 1}
          />
        </PaginationItem> */}

        {/* LEFT SIDE */}
        {start > 1 && (
          <>
            <PaginationItem>
              <PaginationLink href={getPageHref(1)}>1</PaginationLink>
            </PaginationItem>

            {start > 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
          </>
        )}

        {/* MIDDLE PAGES */}
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={getPageHref(page)}
              isActive={page === currentPage}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* RIGHT SIDE */}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationLink href={getPageHref(totalPages)}>
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        {/* Next */}
        <PaginationItem>
          <PaginationNext
            href={getPageHref(currentPage + 1)}
            aria-disabled={currentPage === totalPages}
          />
        </PaginationItem>

      </PaginationContent>
    </Pagination>
  );
}
