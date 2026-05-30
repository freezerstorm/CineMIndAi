import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CineMind AI — Find any movie with AI",
    template: "%s · CineMind AI",
  },
  description:
    "Describe a memory, a scene or a line of dialogue and let CineMind AI find the film, series, anime or documentary you're looking for.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
