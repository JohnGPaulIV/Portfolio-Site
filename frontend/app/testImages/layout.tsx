import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://jgp.dev"),

    title: "John Paul | Software Engineer",

    description: "John Gilbert Paul IV is a software engineer, James Madison University computer science graduate, and co-founder of Daubert, specializing in full-stack development, backend engineering, and systems programming.",

    authors: [{ name: "John Gilbert Paul IV" }],

    alternates: {
        canonical: "/",
    },

    robots: {
        index: true,
        follow: true,
    },

    openGraph: {
        title: "John paul | Software Engineer",
        description: "Explore my software engineering experience, technical projects, and professional background.",
        url: "https://jgp.dev",
        siteName: "John Paul - Portfolio",
        type: "website",
        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "John Paul - Software Engineering Portfolio",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "John Paul | Software Engineer",
        description: "Explore my software engineering experience, technical projects, and professional background.",
        images: ["/og-image.png"],
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col bg-[oklch(0.0906_0.0691_260)] text-[oklch(0.96_0.006_190)]">{children}</body>
        </html>
    );
}
