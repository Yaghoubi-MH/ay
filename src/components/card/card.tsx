"use client";

import {
  Card as ShadcnCard,
  CardContent as ShadcnCardContent,
  CardHeader as ShadcnCardHeader,
} from "@/components/ui/card";
import { type ComponentProps } from "react";

export function Card({ ...props }: ComponentProps<typeof ShadcnCard>) {
  return <ShadcnCard {...props} />;
}

export function CardHeader({ ...props }: ComponentProps<typeof ShadcnCardHeader>) {
  return <ShadcnCardHeader {...props} />;
}

export function CardContent({ ...props }: ComponentProps<typeof ShadcnCardContent>) {
  return <ShadcnCardContent {...props} />;
}
