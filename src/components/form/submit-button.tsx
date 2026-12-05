"use client";

import { type ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import Button from "../button/button";

type Props = ComponentProps<typeof Button>;

export default function SubmitButton({ children, ...props }: Props) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} {...props}>
      {children}
    </Button>
  );
}
