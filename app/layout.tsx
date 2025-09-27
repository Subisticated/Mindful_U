import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Mindful U - Digital Mental Health Support",
  description: "Comprehensive mental health platform for college students",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <div className="min-h-screen bg-background">
          <Navigation />
          <main className="lg:pl-64">
            <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
              <Suspense>{children}</Suspense>
            </div>
          </main>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
