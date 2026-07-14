'use client'

import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from './animations'
import { CheckCircle2, ArrowRight, Star } from 'lucide-react'

const plans = [
  {
    name: 'Essencial',
    price: 'R$ 497+',
    period: '/projeto',
    description: 'Para quem precisa de uma presença digital simples, bonita e bem apresentada.',
    featured: false,
    cta: 'Começar Essencial',
    color: '#2962FF',
    features: [
      'Landing page completa',
      'Design responsivo',
      'SEO técnico básico',
      'Integração com WhatsApp',
      'Publicação combinada no escopo',
      '1 rodada de revisão',
    ],
  },
  {
    name: 'Pro',
    price: 'R$ 997+',
    period: '/projeto',
    description: 'Para negócios que precisam de mais páginas, texto mais completo e integrações simples.',
    featured: true,
    cta: 'Escolher Pro',
    color: '#7C3AED',
    badge: 'Mais pedido',
    features: [
      'Tudo do Essencial +',
      'Até 5 páginas ou seções completas',
      'Apoio com IA para copy e estrutura',
      'Integração simples com formulário',
      'Base para analytics',
      'Seções comerciais mais completas',
      '2 rodadas de revisão',
    ],
  },
  {
    name: 'Sob medida',
    price: 'Sob Consulta',
    period: '',
    description: 'Para projetos maiores, com escopo personalizado e acompanhamento mais próximo.',
    featured: false,
    cta: 'Pedir proposta',
    color: '#3FB950',
    features: [
      'Tudo do Pro +',
      'Quantidade de páginas sob medida',
      'Direção visual personalizada',
      'Publicação com boas práticas',
      'Orientação para uso do site',
      'Suporte estendido combinado',
      'Revisões conforme acordo',
      'Plano de evolução do site',
    ],
  },
]

export default function PricingSection() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" id="precos">
      {/* Separator */}
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(41,98,255,0.25), transparent)' }} />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 80%, rgba(41,98,255,0.05) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-label justify-center">Investimento</span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight" style={{ fontFamily: 'var(--font-sora)' }}>
            Planos claros para sair do{' '}
            <span className="text-gradient">amador</span>
          </h2>
          <p className="text-[#8B949E] text-lg">
            Valores-base para referência. O orçamento final depende do escopo, páginas e integrações.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6 items-stretch"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              custom={i}
              className={`pricing-card flex flex-col ${plan.featured ? 'featured md:-mt-4 md:mb-4' : ''}`}
              whileHover={{ y: -6 }}
            >
              {/* Featured badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#2962FF] to-[#7C3AED] text-white shadow-lg">
                    <Star size={10} fill="white" />
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <div
                  className="text-xs font-mono uppercase tracking-widest mb-2"
                  style={{ color: plan.color }}
                >
                  {plan.name}
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="text-4xl font-bold"
                    style={{ fontFamily: 'var(--font-sora)', color: plan.price.startsWith('R') ? plan.color : '#F0F6FC' }}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-[#484F58] text-sm mb-1">{plan.period}</span>
                  )}
                </div>
                <p className="text-[#8B949E] text-sm leading-relaxed">{plan.description}</p>
              </div>

              {/* Divider */}
              <div className="h-px w-full mb-6" style={{ background: `linear-gradient(90deg, ${plan.color}40, transparent)` }} />

              {/* Features */}
              <ul className="flex flex-col gap-2.5 flex-1 mb-8">
                {plan.features.map(feat => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#8B949E]">
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.a
                href="#"
                className={`flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.featured
                    ? 'btn-primary'
                    : 'btn-outline'
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={
                  plan.featured
                    ? {}
                    : { borderColor: `${plan.color}40`, color: plan.color }
                }
              >
                {plan.cta}
                <ArrowRight size={14} />
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Guarantee note */}
        <motion.p
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={3}
          className="text-center text-[#484F58] text-sm mt-10"
        >
          Pagamento e prazos são combinados antes do início · Escopo fechado evita surpresas
        </motion.p>
      </div>
    </section>
  )
}
