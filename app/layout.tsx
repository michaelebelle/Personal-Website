import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Michael Ebelle',
  description: 'Senior Software Engineer — Backend systems, ML/AI pipelines, and LLM applications. Based in NYC.',
  openGraph: {
    title: 'Michael Ebelle',
    description: 'Senior Software Engineer — Backend, ML/AI Systems',
    url: 'https://michaelebelle.dev',
    siteName: 'Michael Ebelle',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased`}>
        {children}
      </body>
    </html>
  )
}
