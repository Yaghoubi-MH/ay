"use client";

import {
  Tooltip as ShadcnTooltip,
  TooltipContent as ShadcnTooltipContent,
  TooltipProvider as ShadcnTooltipProvider,
  TooltipTrigger as ShadcnTooltipTrigger,
} from "@/components/ui/tooltip";
import { type ComponentProps } from "react";

export function TooltipProvider({ ...props }: ComponentProps<typeof ShadcnTooltipProvider>) {
  return <ShadcnTooltipProvider {...props} />;
}

export function Tooltip({ ...props }: ComponentProps<typeof ShadcnTooltip>) {
  return <ShadcnTooltip {...props} />;
}

export function TooltipTrigger({ ...props }: ComponentProps<typeof ShadcnTooltipTrigger>) {
  return <ShadcnTooltipTrigger {...props} />;
}

export function TooltipContent({ ...props }: ComponentProps<typeof ShadcnTooltipContent>) {
  return <ShadcnTooltipContent {...props} />;
}
