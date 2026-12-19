import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRO 360 Events | Thoughtfully Planned. Beautifully Experienced.",
  description:
    "An independent website concept for PRO 360 Events, showcasing event planning, coordination and production services.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
