import type { Metadata } from "next"

import { AppProviders } from "./providers"
import "./globals.css"

export const metadata: Metadata = {
  title: "ITGEN | Digital Engineering & Talent Delivery",
  description:
    "ITGEN accompagne les entreprises avec des services en product engineering, cloud, data, design et renfort d'equipe.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-screen">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
