import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Montserrat } from "next/font/google";
import { Toaster } from "sonner";
import { CommandProvider } from "@/components/shared/command-provider";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://excodeproject.com"),
  title: {
    default: "Excode Project — Build. Learn. Innovate.",
    template: "%s — Excode Project",
  },
  description:
    "Marketplace aset digital premium dan studio pengembangan project. Source code, UI kit, desain, hingga pendampingan project & karya ilmiah.",
  applicationName: "Excode Project",
  keywords: [
    "Excode Project",
    "marketplace aset digital",
    "source code",
    "UI kit",
    "jasa pembuatan website",
    "pendampingan karya ilmiah",
  ],
  authors: [{ name: "Excode Project" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Excode Project",
    title: "Excode Project — Build. Learn. Innovate.",
    description:
      "Aset digital premium dan layanan pengembangan project untuk developer, kreator, dan mahasiswa.",
    images: [{ url: "/brand/bg.png", width: 1536, height: 512, alt: "Excode Project" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Excode Project — Build. Learn. Innovate.",
    description: "Aset digital premium dan studio pengembangan project.",
    images: ["/brand/bg.png"],
  },
  icons: {
    icon: [{ url: "/brand/pp.png", type: "image/png" }],
    apple: [{ url: "/brand/pp.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${montserrat.variable} ${inter.variable} ${jetbrains.variable} bg-page`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-page font-sans text-fg">
        <a
          href="#main-content"
          className="sr-only z-100 rounded-md bg-gold-500 px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Lewati ke konten utama
        </a>
        <CommandProvider>{children}</CommandProvider>
        <Toaster
          position="top-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "#121214",
              border: "1px solid #26262b",
              color: "#fbf8f1",
            },
          }}
        />
      </body>
    </html>
  );
}
