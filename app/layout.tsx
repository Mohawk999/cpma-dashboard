import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "CPMA Convention Dashboard",
  description: "CPMA Convention attendee and company lookup dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased h-full">
      <body className="h-full">
        <div className="flex h-full">
          <Sidebar />
          <main className="flex-1 ml-64 bg-[#f9fafb] min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
