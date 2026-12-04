import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruth Lagurin | Personal Website",
  description: "Welcome to Ruth Lagurin's personal portfolio website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080a0f] text-slate-100">
        <nav className="border-b border-slate-700/80 bg-[#080a0f]">
          <div className="mx-auto flex max-w-6xl items-center justify-start px-6 py-5">
            <div className="flex gap-6 font-medium">
              <Link
                href="/"
                className="text-slate-200 transition-colors hover:text-blue-300"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="text-slate-200 transition-colors hover:text-blue-300"
              >
                About
              </Link>

              <Link
                href="/projects"
                className="text-slate-200 transition-colors hover:text-blue-300"
              >
                Projects
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
