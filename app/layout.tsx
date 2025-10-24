import type React from "react"
import type { Metadata } from "next"
import { Geist, Manrope } from "next/font/google"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
  preload: true,
  fallback: ["system-ui", "arial"],
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  preload: true,
  fallback: ["system-ui", "arial"],
})

export const metadata: Metadata = {
  title: "The Winsome Experience - Premium Event Planning & Coordination Services",
  description:
    "Transform your special moments with The Winsome Experience - Nigeria's premier event planning and coordination company. Weddings, birthdays, corporate events, anniversaries, and baby showers. Creating unforgettable experiences since 2017.",
  keywords:
    "event planning Nigeria, wedding planning Lagos, corporate events, birthday parties, anniversary planning, baby showers, event coordination, The Winsome Experience",
  authors: [{ name: "The Winsome Experience" }],
  creator: "The Winsome Experience",
  publisher: "The Winsome Experience",
  robots: "index, follow",
  openGraph: {
    title: "The Winsome Experience - Premium Event Planning Services",
    description: "Nigeria's premier event planning company creating unforgettable experiences since 2017",
    type: "website",
    locale: "en_NG",
    siteName: "The Winsome Experience",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Winsome Experience - Premium Event Planning Services",
    description: "Nigeria's premier event planning company creating unforgettable experiences since 2017",
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  generator: "v0.app",

  // 👇 point to your jpeg
  icons: {
    icon: "/icon.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${manrope.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://docs.google.com" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="font-sans">
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  )
}
