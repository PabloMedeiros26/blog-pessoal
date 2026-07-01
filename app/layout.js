import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Meu Blog",
  description: "Blog pessoal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <header className="border-b bg-white px-4 py-4">
          <nav className="max-w-2xl mx-auto flex justify-between items-center">
            <Link href="/" className="font-bold text-lg">Meu Blog</Link>
            <div className="flex gap-4 text-sm">
              <Link href="/" className="hover:underline">Posts</Link>
              <Link href="/sobre" className="hover:underline">Sobre</Link>
            </div>
          </nav>
        </header>

        <main className="flex-1">
          {children}
        </main>

        <footer className="border-t bg-white px-4 py-6 text-center text-sm text-gray-500">
          Feito com Next.js
        </footer>
      </body>
    </html>
  );
}