import { Google_Sans, Google_Sans_Code } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const fontMono = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-google-sans-code",
  weight: ["400", "500"],
  display: "swap",
})

export const metadata = {
  title: "Arumugam Marimuthu",
  description: "Senior Developer Support Engineer Portfolio",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-google-sans",
        googleSans.variable
      )}
    >
      <body className="overflow-x-hidden">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
