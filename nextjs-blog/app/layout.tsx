import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Next.js Blog",
  description: "Next.js ile yapılmış basit bir blog uygulaması",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow max-w-3xl mx-auto w-full p-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
