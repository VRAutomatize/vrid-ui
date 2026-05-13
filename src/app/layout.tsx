import { AppProviders } from "@/components/providers/app-providers";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";

import "./globals.css";
import { getThemeBootstrapInlineScript } from "@/lib/preferences/theme-bootstrap-script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://account.vrcloud.app"),
  title: {
    default: "VR Cloud · Conta",
    template: "%s · VR Cloud",
  },
  description:
    "Identidade oficial VR Cloud para login seguro entre Flow, Docs, Dot e demais produtos.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1C1C" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const boot = getThemeBootstrapInlineScript();
  return (
    <html
      suppressHydrationWarning
      lang="pt-BR"
      className={`${geistSans.variable} light h-full`}
    >
      <body className="flex min-h-full flex-col bg-background antialiased selection:bg-muted">
        {/* Inline síncrono: evita usar next/script com filho texto (React 19) para o bootstrap de tema */}
        <script
          id="vrcloud-theme-bootstrap"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: boot }}
        />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
