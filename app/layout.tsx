import { Chatbot } from "@/components/chat/Chatbot";
import { LangProvider } from "@/lib/lang";
import { DossiersProvider } from "@/lib/store";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Adala Justice — Cabinet d'avocats digital",
  description: "Déposez votre dossier, suivez chaque étape, recevez votre fiche tribunal avec QR vérifiable.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen">
        <LangProvider>
          <DossiersProvider>
            {children}
            <Chatbot />
            <Toaster richColors position="top-center" toastOptions={{ style: { background: "#0b1220", border: "1px solid rgba(201,168,106,0.3)", color: "#fff" } }} />
          </DossiersProvider>
        </LangProvider>
      </body>
    </html>
  );
}
