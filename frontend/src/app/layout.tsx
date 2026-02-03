import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/home/layout/Navbar";
export const metadata: Metadata = {
  title: "Solace",
  description: "Therapy for anxiety, trauma, and burnout in Santa Monica & across California",
  icons: {
    icon: "/Assignment/Logo.png",
    shortcut: "/Assignment/Logo.png",
    apple: "/Assignment/Logo.png"
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}


