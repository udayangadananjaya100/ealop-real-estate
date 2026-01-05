import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Ealop Real Estate | Premium Commercial Properties in Sri Lanka",
  description: "Sri Lanka's premier platform for commercial real estate investment. Discover hotels, warehouses, offices, factories, and retail properties with smart search, ROI calculations, and investment intelligence.",
  keywords: "commercial real estate, Sri Lanka property, hotels for sale, warehouses, office space, industrial property, investment property",
  openGraph: {
    title: "Ealop Real Estate | Premium Commercial Properties",
    description: "Discover premium commercial properties in Sri Lanka",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <Navbar />
        <main style={{ minHeight: '100vh', paddingTop: 'var(--navbar-height)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
