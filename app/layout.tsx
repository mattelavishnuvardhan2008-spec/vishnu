import { TopBar } from '@/components/TopBar'
import './globals.css'

export const metadata = { title: 'Class Code' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-blue-lightest text-blue-darkest antialiased">
        <TopBar />
        {children}
      </body>
    </html>
  )
}
