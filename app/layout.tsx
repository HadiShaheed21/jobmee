import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { LanguageProvider } from "@/components/LanguageProvider";


export const metadata: Metadata = {
  metadataBase: new URL("https://jobmee.in"),
  title: "JobMee | Find Jobs and Hire Employees in Kerala",
  description:
    "Find jobs in Kerala or connect with employees for your business. Explore opportunities in hospitality, cleaning, events, retail, delivery, office support, IT, and more.",
  openGraph: {
    title: "JobMee | Find Jobs and Hire Employees in Kerala",
    description:
      "Find jobs in Kerala or connect with employees for your business.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
       <LanguageProvider>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
       </LanguageProvider>
      </body>
    </html>
  );
}
