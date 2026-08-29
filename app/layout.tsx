import type { Metadata } from "next";
import "./globals.css";
import { APP_NAME, TOURNAMENT_EDITION } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${APP_NAME} | ${TOURNAMENT_EDITION}`,
  description: "Official Tournament Portal: Live Scores, Standings, Rosters and Realtime Match Events",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
