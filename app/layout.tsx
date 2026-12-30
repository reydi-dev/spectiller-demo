import Link from "next/link"
import "./style.css"

export const metadata = { title: "SpecTiller Demo" }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en">
    <body>
      <header><Link href="/"><i aria-hidden="true">✓</i> SpecTiller Demo</Link></header>
      <main>{children}</main>
    </body>
  </html>
}
