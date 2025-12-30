import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Retro Pomodoro Timer",
  description: "A retro-themed Pomodoro timer with multiple themes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
