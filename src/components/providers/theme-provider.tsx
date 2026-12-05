import { ThemeProvider as NextThemeProvider, type ThemeProviderProps } from "next-themes";

export default function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="light">
      {children}
    </NextThemeProvider>
  );
}
