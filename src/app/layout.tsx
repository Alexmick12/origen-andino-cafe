import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { OrderProvider } from "@/context/OrderContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Origen Andino Café | Café de especialidad colombiano",
  description:
    "Café de especialidad de Antioquia, Huila y el Eje Cafetero. Tostado en lotes cortos, con compra directa a productores colombianos.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-crema font-sans text-cafe antialiased">
        <OrderProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </OrderProvider>
      </body>
    </html>
  );
}
