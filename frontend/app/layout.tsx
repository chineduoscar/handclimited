import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "H & C Limited | Engineering Solutions in West Africa",
    template: "%s | H & C Limited",
  },
  description:
    "Electrical, electronics, telecommunication and air conditioning engineering for buildings and the oil and gas industry in West Africa.",
  keywords: [
    "H & C Limited",
    "Electrical Engineering Nigeria",
    "Air Conditioning Installation",
    "Telecommunication Engineering",
    "Electronics Engineering",
    "Oil and Gas Engineering Services",
    "Building Services Engineering",
    "Engineering Company in West Africa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${poppins.className} min-h-full flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
