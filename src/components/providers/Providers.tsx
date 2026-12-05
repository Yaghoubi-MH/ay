import { type ReactNode } from "react";
import { TooltipProvider } from "../ui/tooltip";
import ThemeProvider from "./theme-provider";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <>
      <ThemeProvider>
        <TooltipProvider>{children}</TooltipProvider>
      </ThemeProvider>
    </>
  );
}
