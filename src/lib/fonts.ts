import localFont from "next/font/local";

export const amiri = localFont({
  src: [
    {
      path: "../../public/assets/fonts/amiri-Regular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-amiri",
  display: "swap",
});

export const iranSans = localFont({
  src: "../../public/assets/fonts/IRANSansWeb.woff",
  weight: "400",
  variable: "--font-iran-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const hafs = localFont({
  src: "../../public/assets/fonts/hefs.otf",
  weight: "400",
  variable: "--font-iran-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
