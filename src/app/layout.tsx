import type { Metadata } from "next"
import { JetBrains_Mono, Noto_Sans_Thai, Poppins } from "next/font/google"
import { LocaleProvider } from "@/components/ui/LocaleProvider"
import { ThemeProvider } from "@/components/ui/ThemeProvider"
import "./globals.css"

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Supanai Hilmee — Front-End Developer",
  description:
    "Portfolio of Supanai Hilmee, a Front-End Developer specializing in React.js, Next.js, Vue.js, Nuxt.js, and modern UI/UX.",
}

const initScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored || (prefersDark ? "dark" : "light");
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    var locale = localStorage.getItem("locale");
    if (locale === "th" || locale === "en") document.documentElement.lang = locale;
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className={`${poppins.variable} ${notoSansThai.variable} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
