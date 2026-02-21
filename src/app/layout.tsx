import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space-grotesk",
    weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
    title: "Rahmat Creative - Portfolio",
    description:
        "Membantu brand dan individu menciptakan desain yang estetik, fungsional, dan mudah dipahami.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="id" className={spaceGrotesk.variable}>
            <body>{children}</body>
        </html>
    );
}
