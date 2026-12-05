import { Toaster as ShadcnToaster } from "@/components/ui/sonner";
import { type ComponentProps } from "react";

type Props = ComponentProps<typeof ShadcnToaster>;

export default function Toaster({ ...props }: Props) {
  return <ShadcnToaster position="top-center" richColors={true} {...props} />;
}
