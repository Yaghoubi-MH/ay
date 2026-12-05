"use client";

import {
  Popover as ShadcnPopover,
  PopoverContent as ShadcnPopoverContent,
  PopoverTrigger as ShadcnPopoverTrigger,
} from "@/components/ui/popover";
import { type ComponentProps } from "react";

export function Popover({ ...props }: ComponentProps<typeof ShadcnPopover>) {
  return <ShadcnPopover {...props} />;
}

export function PopoverTrigger({ ...props }: ComponentProps<typeof ShadcnPopoverTrigger>) {
  return <ShadcnPopoverTrigger {...props} />;
}

export function PopoverContent({ ...props }: ComponentProps<typeof ShadcnPopoverContent>) {
  return <ShadcnPopoverContent {...props} />;
}
