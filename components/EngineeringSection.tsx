'use client'

import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, slideLeft, slideRight } from './animations'
import { CheckCircle2, Clock, Headphones, Users, ArrowRight } from 'lucide-react'

const features = [
  'Estrutura pensada para explicar sua oferta rápido',
  'Copy clara, direta e sem enrolação',
  'Botões e caminhos de contato bem posicionados',
  'Base preparada para medir resultados quando necessário',
  'Responsividade e performance desde o primeiro layout',
]

const metrics = [
  { label: 'Entrega típica', value: '7-14 dias',      icon: Clock,       color: '#2962FF' },
  { label: 'Atendimento',    value: 'Direto 1:1',     icon: Headphones,  color: '#7C3AED' },
  { label: 'Processo',       value: 'Escopo claro',   icon: Users,       color: '#3FB950' },
]

export default function EngineeringSection() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" id="engenharia">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 60% at 0% 50%, rgba(41,98,255,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 60% 60% at 100% 50%, rgba(124,58,237,0.06) 0%, transparent 60%)
          `,
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Feature list */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={slideLeft}
          >
            <span className="section-label">A Solução</span>
            <h2
              className="text-4xl lg:text-5xl font-bold mb-3 leading-tight"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              Um site com cara de marca séria,{' '}
              <span className="block text-gradient">feito sem complicar</span>
            </h2>
            <p className="text-[#8B949E] text-lg leading-relaxed mb-8">
              A entrega combina direção visual, texto organizado e desenvolvimento responsivo.
              A ideia é simples: fazer sua marca parecer mais confiável e facilitar o contato
              de quem já está interessado.
            </p>

            {/* Feature checklist */}
            <ul className="flex flex-col gap-3 mb-10">
              {features.map((feat, i) => (
                <motion.li
                  key={feat}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3 text-[#8B949E]"
                >
                  <CheckCircle2 size={18} className="text-[#2962FF] mt-0.5 flex-shrink-0" />
                  <span className="text-sm leading-relaxed">{feat}</span>
                </motion.li>
              ))}
            </ul>

            {/* AI-assisted copy badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-2 text-sm text-[#8B949E]"
            >
              <CheckCircle2 size={16} className="text-[#7C3AED]" />
              Apoio com IA para organizar copy, estrutura e variações de texto
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.65 }}
              className="flex items-center gap-2 text-sm text-[#8B949E] mt-2"
            >
              <CheckCircle2 size={16} className="text-[#7C3AED]" />
              Configuração de medição pode ser adicionada conforme a ferramenta usada
            </motion.div>

            <motion.a
              href="#precos"
              className="btn-primary mt-8 inline-flex"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              Quero melhorar meu site
              <ArrowRight size={16} />
            </motion.a>
          </motion.div>

          {/* Right: Metrics card */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={slideRight}
          >
            <div className="glass-strong rounded-3xl p-8 relative overflow-hidden">
              {/* Background decoration */}
              <div
                className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(41,98,255,0.08), transparent 70%)' }}
              />

              {/* Header */}
              <div className="mb-6 pb-6 border-b border-[#21262D]">
                <p className="text-xs font-mono text-[#484F58] mb-1">Índice de Qualidade</p>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-bold text-gradient" style={{ fontFamily: 'var(--font-sora)' }}>
                    9.8
                  </span>
                  <span className="text-[#8B949E] text-sm mb-1">/ 10</span>
                </div>
                <div className="flex gap-1 mt-2">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} width="14" height="14" fill="#FEBC2E" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <span className="text-xs text-[#484F58] ml-1">padrão de qualidade</span>
                </div>
              </div>

              {/* Metrics */}
              <div className="flex flex-col gap-4">
                {metrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{ background: `${m.color}08`, border: `1px solid ${m.color}20` }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${m.color}15` }}
                    >
                      <m.icon size={18} style={{ color: m.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-[#484F58]">{m.label}</p>
                      <p className="text-base font-semibold text-white" style={{ fontFamily: 'var(--font-sora)' }}>
                        {m.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom tag */}
              <div className="mt-6 text-center">
                <span className="text-xs font-mono text-[#484F58]">
                  Qualidade visual, técnica e comercial no mesmo fluxo
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
