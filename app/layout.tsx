import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Runway Tracker — Know Your Burn Rate Before It Burns You",
  description: "Track startup runway with expense forecasting. Connect bank accounts, predict runway based on burn rate and upcoming expenses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4b673a9d-1899-4888-87c8-b9a03a95e2b4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
