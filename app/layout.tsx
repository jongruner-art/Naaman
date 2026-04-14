import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Naaman Insights — AI-Powered Medicare Plan Matching',
  description:
    'Find your ideal Medicare plan with AI-powered analysis. Compare formularies, networks, and benefits across top carriers to get personalized top-3 recommendations.',
  keywords: 'Medicare, Medicare Advantage, Medicare Part D, plan comparison, health insurance brokerage, formulary, network',
  openGraph: {
    title: 'Naaman Insights — AI-Powered Medicare Plan Matching',
    description: 'Personalized Medicare plan recommendations powered by AI.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  )
}
