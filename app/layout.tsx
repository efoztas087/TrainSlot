import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MotoFix | Motorzaak & Werkplaats",
  description: "MotoFix verkoopt motoraccessoires en verzorgt onderhoud en reparaties met online afspraak en iDEAL betaling."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
