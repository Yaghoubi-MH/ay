import { Input as ShadcnInput } from "@/components/ui/input";
import { type ComponentProps } from "react";

type Props = ComponentProps<typeof ShadcnInput>;

export default function Input({ ...props }: Props) {
  return <ShadcnInput {...props} />;
}
