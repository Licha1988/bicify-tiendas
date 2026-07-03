import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: "Bicify para Tiendas | CRM, catálogo y alcance",
  description:
    "Sumate al ecosistema Bicify: CRM con WhatsApp e Instagram, catálogo de bicis y acceso a miles de ciclistas activos.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
