import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Omkar B. | AI Software Engineer",
  description: "Portfolio of Omkar B., AI Software Engineer specializing in GenAI, Backend Development, and Microservices.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="dashboard-layout">
          <Sidebar />
          <main className="dashboard-content" style={{ position: 'relative' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
