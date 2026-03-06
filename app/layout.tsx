import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solar Galaxy | The Future of Sydney is Powered by the Sun",
  description:
    "Join 1,000+ Sydney homes orbiting the new energy economy. 4.7-star rated solar installation with cutting-edge technology.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
