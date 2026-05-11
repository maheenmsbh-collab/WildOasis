import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useSearchParams } from "react-router-dom";

export type PaginationType = {
  total: number;
  totalPagesAvailable: number;
  NextPg: boolean; 
  PrevPg: boolean; 
  page: number;
  limit: number;
};

function ApplyPagination({ pagination }: { pagination: PaginationType }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { NextPg, PrevPg, limit, page, total, totalPagesAvailable } = pagination;

  function handlePages(newPage: number) {
    if (newPage < 1 || newPage > totalPagesAvailable) return;
    searchParams.set("page", String(newPage));
    setSearchParams(searchParams);
  }

  const start = (page - 1) * limit + 1;
  const end = Math.min(start + limit - 1, total);

  const disabledStyle = "pointer-events-none opacity-50"; 

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-2 w-full mt-4">
      <p className="text-sm text-muted-foreground">
        Showing {start} to {end} of {total} results
      </p>

      <Pagination className="flex justify-center">
        <PaginationContent className="space-x-1">

          
          <PaginationItem>
            <PaginationLink
              href="#"
              onClick={() => handlePages(1)}
              className={!PrevPg ? disabledStyle : "px-3 py-1"}
            >
              First
            </PaginationLink>
          </PaginationItem>

          
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={() => PrevPg && handlePages(page - 1)}
              className={!PrevPg ? disabledStyle : "px-3 py-1"}
            />
          </PaginationItem>

          
          <PaginationItem>
            <PaginationLink href="#" className="px-3 py-1 font-bold">
              {page}
            </PaginationLink>
          </PaginationItem>

          
          {totalPagesAvailable > 1 && page < totalPagesAvailable && (
            <PaginationItem>
              <PaginationEllipsis className="px-3 py-1" />
            </PaginationItem>
          )}

          
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={() => NextPg && handlePages(page + 1)}
              className={!NextPg ? disabledStyle : "px-3 py-1"}
            />
          </PaginationItem>

          
          <PaginationItem>
            <PaginationLink
              href="#"
              onClick={() => handlePages(totalPagesAvailable)}
              className={!NextPg ? disabledStyle : "px-3 py-1"}
            >
              Last
            </PaginationLink>
          </PaginationItem>

        </PaginationContent>
      </Pagination>
    </div>
  );
}

export default ApplyPagination;
