'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { whatsappHref } from '@/lib/contact'

const navLinks = [
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Processo', href: '/#processo' },
  { label: 'Portfólio', href: '/#portfolio' },
  { label: 'Sobre', href: '/sobre-nos' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-white/10 bg-black/76 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="FORQ - início"
          >
            <Image
              src="/brand/forq-logo-horizontal-tight.png"
              alt="FORQ"
              width={1845}
              height={390}
              priority
              className="h-5 w-auto max-w-[112px] object-contain brightness-110 transition-opacity duration-300 group-hover:opacity-80 sm:h-6 sm:max-w-[132px]"
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-12">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + index * 0.04, duration: 0.45 }}
                className="nav-link"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <a href={whatsappHref} target="_blank" rel="noreferrer" className="nav-cta hidden sm:inline-flex btn-outline">
            Fale diretamente comigo!
          </a>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white lg:hidden"
            onClick={() => setMobileOpen(value => !value)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl border border-white/10 bg-black/94 p-4 shadow-2xl shadow-black/70 backdrop-blur-xl sm:top-24 lg:hidden"
          >
            <nav className="flex flex-col">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-white/8 px-2 py-4 text-sm text-white/78"
                >
                  {link.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-4"
              >
                Solicitar projeto
                <ArrowUpRight size={15} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
