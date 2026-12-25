import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Server Component: it wraps every page with the same navigation and footer.
export const metadata = {
  title: "Smart School Revision Platform",
  description: "Learn subjects and practise national examination questions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
