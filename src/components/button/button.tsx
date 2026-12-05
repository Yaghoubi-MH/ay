"use client";

import { type ComponentProps } from "react";
import { Button as ShadcnButton } from "../ui/button";

type Props = Omit<ComponentProps<typeof ShadcnButton>, "variant"> & {
  variant?: "default" | "destructive" | "link";
};

export default function Button({ children, ...props }: Props) {
  return <ShadcnButton {...props}>{children}</ShadcnButton>;
}
