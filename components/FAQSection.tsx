'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from './animations'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Como funciona o prazo de entrega?',
    a: 'O prazo é combinado antes do início e depende do tamanho do projeto, quantidade de páginas, materiais enviados e integrações necessárias. Projetos simples normalmente ficam na faixa de 7 a 14 dias após briefing, pagamento e envio dos materiais.',
  },
  {
    q: 'Posso fazer o site em partes?',
    a: 'Sim. Podemos começar com uma landing page ou site simples e evoluir depois com novas páginas, integrações e melhorias conforme sua necessidade e orçamento.',
  },
  {
    q: 'Meu site vai ser rápido e responsivo?',
    a: 'Sim. A construção prioriza layout mobile first, estrutura leve, imagens otimizadas quando aplicável e boas práticas de performance. A velocidade final também depende da hospedagem, imagens, scripts externos e ferramentas conectadas.',
  },
  {
    q: 'Quais são as formas de pagamento?',
    a: 'As formas de pagamento são combinadas na proposta. Em geral, o projeto começa após um sinal ou pagamento inicial, e o restante pode ser alinhado conforme o escopo.',
  },
]

export default function FAQSection() {
  const { ref, isInView } = useScrollReveal(0.1)
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.25), transparent)' }} />

      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="section-label justify-center">FAQ</span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-sora)' }}>
            Dúvidas{' '}
            <span className="text-gradient">Frequentes</span>
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="flex flex-col gap-3"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              variants={fadeUp}
              custom={i}
              className="card overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-6 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span
                  className="text-base font-medium text-white group-hover:text-[#7C3AED] transition-colors"
                  style={{ fontFamily: 'var(--font-sora)' }}
                >
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={18} className="text-[#484F58]" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="px-6 pb-6">
                      <div className="h-px w-full bg-[#21262D] mb-4" />
                      <p className="text-[#8B949E] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
