import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "HolaSeva | Farm Machinery and Services",
  description: "Find, compare and book farm machinery and services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-green-950">
        <AppProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
          <footer className="py-6 text-center text-sm">HolaSeva · Student prototype with sample data</footer>
        </AppProvider>
      </body>
    </html>
  );
}
