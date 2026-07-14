'use client'

import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp } from './animations'
import { Clock, ArrowRight, ShieldCheck } from 'lucide-react'

export default function CTASection() {
  const { ref, isInView } = useScrollReveal(0.15)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(41,98,255,0.25), transparent)' }} />

      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="relative glass-strong rounded-3xl p-10 lg:p-16 text-center overflow-hidden"
        >
          {/* Background decorations */}
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl"
            style={{
              background: `
                radial-gradient(ellipse 80% 60% at 20% 30%, rgba(41,98,255,0.12) 0%, transparent 60%),
                radial-gradient(ellipse 60% 60% at 80% 70%, rgba(124,58,237,0.12) 0%, transparent 60%)
              `,
            }}
          />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-10 rounded-3xl"
            style={{
              backgroundImage: `linear-gradient(rgba(41,98,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(41,98,255,0.3) 1px, transparent 1px)`,
              backgroundSize: '30px 30px',
            }}
          />

          {/* Animated clock icon */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
            className="relative z-10 w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(41,98,255,0.2), rgba(124,58,237,0.2))', border: '1px solid rgba(41,98,255,0.3)' }}
          >
            <Clock size={28} className="text-[#2962FF]" style={{ animation: 'none' }} />
          </motion.div>

          <div className="relative z-10">
            <span className="section-label justify-center mb-4">Processo Claro</span>

            <h2
              className="text-4xl lg:text-5xl font-bold leading-tight mb-4"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Um site premium em um prazo{' '}
              <span className="text-gradient">combinado antes</span>
              <br />
              <span className="text-[#8B949E]">com escopo e revisões definidos.</span>
            </h2>

            <p className="text-[#8B949E] text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              Antes de começar, alinhamos objetivo, páginas, materiais, prazo e revisões.
              Assim você sabe exatamente o que será entregue e acompanha o projeto sem ruído.
            </p>

            {/* Guarantee badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
              {[
                { icon: ShieldCheck, label: 'Escopo aprovado', color: '#3FB950' },
                { icon: Clock,       label: 'Prazo combinado', color: '#2962FF' },
                { icon: ArrowRight,  label: 'Revisões claras', color: '#7C3AED' },
              ].map(b => (
                <div key={b.label} className="flex items-center gap-2 glass rounded-full px-4 py-2">
                  <b.icon size={14} style={{ color: b.color }} />
                  <span className="text-sm text-[#8B949E]">{b.label}</span>
                </div>
              ))}
            </div>

            {/* Main CTA */}
            <motion.a
              href="#precos"
              className="btn-primary text-lg px-10 py-4 inline-flex mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{ animation: 'pulse-glow 2s ease-in-out infinite' }}
            >
              QUERO PLANEJAR MEU SITE
              <ArrowRight size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
