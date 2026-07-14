'use client'

import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from './animations'

const testimonials = [
  {
    name: 'Projeto demonstrativo',
    role: 'Landing page - SaaS',
    avatar: '01',
    avatarColor: '#2962FF',
    stars: 5,
    text: 'Exemplo de estrutura para apresentar serviços, benefícios, prova visual e chamada para ação em uma página rápida e profissional.',
  },
  {
    name: 'Projeto demonstrativo',
    role: 'Site institucional - Serviço local',
    avatar: '02',
    avatarColor: '#7C3AED',
    stars: 5,
    text: 'Modelo pensado para gerar confiança, explicar serviços com clareza e facilitar contato via WhatsApp, formulário ou link de agendamento.',
  },
]

export default function TestimonialsSection() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.25), transparent)' }} />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <span className="section-label justify-center">Aplicações</span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-sora)' }}>
            Estruturas pensadas para{' '}
            <span className="text-gradient">negócios reais</span>
          </h2>
          <p className="text-[#8B949E] text-lg">
            Enquanto a FORQ cresce, esta área mostra formatos de projeto que podem ser adaptados para negócios reais.
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              custom={i}
              className="card p-7 relative overflow-hidden group"
              whileHover={{ y: -4 }}
            >
              {/* Quote mark */}
              <div
                className="absolute top-5 right-6 text-7xl font-serif leading-none opacity-[0.05] select-none pointer-events-none"
                style={{ color: t.avatarColor }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <svg key={s} width="14" height="14" fill="#FEBC2E" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-[#8B949E] text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.avatarColor}, ${t.avatarColor}88)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold" style={{ fontFamily: 'var(--font-sora)' }}>
                    {t.name}
                  </p>
                  <p className="text-[#484F58] text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 text-center"
        >
          {[
            { value: 'Sites', label: 'Institucionais' },
            { value: 'LPs',   label: 'Páginas de serviço' },
            { value: 'UX',    label: 'Interfaces claras' },
          ].map(stat => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-3xl font-bold text-gradient" style={{ fontFamily: 'var(--font-sora)' }}>
                {stat.value}
              </span>
              <span className="text-xs text-[#484F58] mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
