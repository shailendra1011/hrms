import "./globals.css";
import { Sora, DM_Sans } from "next/font/google";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata = {
  title: "PeopleOS — HRMS Platform",
  description: "Modern HR Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <body
        className="bg-[#FAFAF7] text-[#1E2A3A]"
        style={{ fontFamily: "var(--font-dm), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}