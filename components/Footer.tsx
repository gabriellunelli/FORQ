'use client'

import Image from 'next/image'
import Link from 'next/link'

const links = [
  { label: 'Sobre', href: '/sobre-nos' },
  { label: 'Termos', href: '/termos-de-uso' },
  { label: 'Privacidade', href: '/privacidade' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex w-fit items-center">
          <Image
            src="/brand/forq-logo-horizontal-tight.png"
            alt="FORQ"
            width={1845}
            height={390}
            className="h-5 w-auto max-w-[120px] object-contain opacity-95"
          />
        </Link>

        <p className="text-xs text-white/36">
          © {new Date().getFullYear()} FORQ. Projeto independente de design e desenvolvimento web.
        </p>

        <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {links.map(link => (
            <Link key={link.href} href={link.href} className="text-xs text-white/42 transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
