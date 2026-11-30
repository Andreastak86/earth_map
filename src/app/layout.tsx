import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Earth Map",
    description: "Utforsk jorda – et hobbyprosjekt om kart og muligheter",
};

const navLinks = [
    { href: "/", label: "Hjem" },
    { href: "/about", label: "Kontakt" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang='no'
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className='min-h-full flex flex-col'>
                <header className='sticky top-0 z-10 border-b border-white/10 bg-slate-950/80 backdrop-blur'>
                    <nav className='mx-auto flex max-w-6xl items-center justify-between px-6 py-4'>
                        <Link
                            href='/'
                            className='flex items-center gap-2 text-lg font-semibold tracking-tight'
                        >
                            <span className='inline-block h-6 w-6 rounded-full bg-linear-to-br from-sky-400 via-emerald-400 to-blue-700' />
                            Earth Map
                        </Link>
                        <ul className='flex gap-6 text-sm text-slate-300'>
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className='transition-colors hover:text-white'
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </header>

                <main className='flex-1'>{children}</main>

                <footer className='border-t border-white/10 py-8 text-center text-sm text-slate-500'>
                    © {new Date().getFullYear()} Earth Map · Et hobbyprosjekt
                </footer>
            </body>
        </html>
    );
}
