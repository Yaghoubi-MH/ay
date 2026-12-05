import {
  Pagination as ShadcnPagination,
  PaginationContent as ShadcnPaginationContent,
  PaginationEllipsis as ShadcnPaginationEllipsis,
  PaginationItem as ShadcnPaginationItem,
  PaginationLink as ShadcnPaginationLink,
  PaginationNext as ShadcnPaginationNext,
  PaginationPrevious as ShadcnPaginationPrevious,
} from "@/components/ui/pagination";
import { type ComponentProps } from "react";

export function Pagination({ ...props }: ComponentProps<typeof ShadcnPagination>) {
  return <ShadcnPagination {...props} />;
}

export function PaginationContent({ ...props }: ComponentProps<typeof ShadcnPaginationContent>) {
  return <ShadcnPaginationContent {...props} />;
}

export function PaginationItem({ ...props }: ComponentProps<typeof ShadcnPaginationItem>) {
  return <ShadcnPaginationItem {...props} />;
}

export function PaginationNext({ ...props }: ComponentProps<typeof ShadcnPaginationNext>) {
  return <ShadcnPaginationNext {...props} />;
}

export function PaginationPrevious({ ...props }: ComponentProps<typeof ShadcnPaginationPrevious>) {
  return <ShadcnPaginationPrevious {...props} />;
}

export function PaginationLink({ ...props }: ComponentProps<typeof ShadcnPaginationLink>) {
  return <ShadcnPaginationLink {...props} />;
}
export function PaginationEllipsis({ ...props }: ComponentProps<typeof ShadcnPaginationEllipsis>) {
  return <ShadcnPaginationEllipsis {...props} />;
}
