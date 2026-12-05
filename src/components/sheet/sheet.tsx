"use client";

import {
  Sheet as ShadcnSheet,
  SheetContent as ShadcnSheetContent,
  SheetTitle as ShadcnSheetTitle,
  SheetTrigger as ShadcnSheetTrigger,
} from "@/components/ui/sheet";
import { type ComponentProps } from "react";

export function Sheet({ ...props }: ComponentProps<typeof ShadcnSheet>) {
  return <ShadcnSheet {...props} />;
}

export function SheetContent({ ...props }: ComponentProps<typeof ShadcnSheetContent>) {
  return <ShadcnSheetContent {...props} />;
}

export function SheetTrigger({ ...props }: ComponentProps<typeof ShadcnSheetTrigger>) {
  return <ShadcnSheetTrigger {...props} />;
}

export function SheetTitle({ ...props }: ComponentProps<typeof ShadcnSheetTitle>) {
  return <ShadcnSheetTitle {...props} />;
}
