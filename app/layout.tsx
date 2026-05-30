import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Injection Detector — Scan AI Prompts for Security Vulnerabilities',
  description: 'Analyze AI prompts for injection attacks, data leaks, and security risks before deployment. Built for AI engineers and security teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cca43477-9800-4c4e-9933-78977f155ce6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
