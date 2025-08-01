import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ahmed Reda Elwan - Personal CV",
  description:
    "Professional CV and Portfolio of Ahmed Reda Elwan - Dental Student, Multidisciplinary Freelancer, and Junior Designer & Developer",
  keywords: "Ahmed Reda Elwan, CV, Portfolio, Dental Student, Freelancer, Designer, Developer",
  authors: [{ name: "Ahmed Reda Elwan" }],
  creator: "Ahmed Reda Elwan",
  openGraph: {
    title: "Ahmed Reda Elwan - Personal CV",
    description:
      "Professional CV and Portfolio of Ahmed Reda Elwan - Dental Student, Multidisciplinary Freelancer, and Junior Designer & Developer",
    siteName: "Ahmed Reda Elwan CV",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
