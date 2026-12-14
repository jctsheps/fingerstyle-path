import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Fingerstyle Path", template: "%s · Fingerstyle Path" },
  description: "A 16-week guitar course: fingerstyle, barre chords, rhythm and useful theory in short daily sessions.",
};

export const viewport: Viewport = { themeColor: "#f6f1e8" };

const NAV = [
  { href: "/", label: "Today" },
  { href: "/path", label: "Path" },
  { href: "/theory", label: "Theory" },
  { href: "/pieces", label: "Pieces" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <header className="border-b border-line bg-card">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
            <Link href="/" className="whitespace-nowrap font-serif text-lg font-semibold tracking-tight">
              Fingerstyle Path
            </Link>
            <nav aria-label="Main" className="flex text-sm font-medium sm:gap-1">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-full px-2 py-2 text-ink/80 sm:px-3 hover:bg-paper hover:text-ink">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
