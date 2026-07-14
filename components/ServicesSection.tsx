'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Boxes, MapPin, MonitorSmartphone, PenTool } from 'lucide-react'
import { fadeUp, staggerContainer, useScrollReveal } from './animations'

const services = [
  {
    icon: MonitorSmartphone,
    title: 'Sites institucionais',
    text: 'Páginas modernas para apresentar seu negócio com clareza, credibilidade e navegação simples.',
  },
  {
    icon: ArrowUpRight,
    title: 'Landing pages',
    text: 'Estruturas diretas para campanhas, lançamentos, serviços e ofertas que precisam de foco.',
  },
  {
    icon: MapPin,
    title: 'Serviços locais',
    text: 'Páginas para profissionais e negócios da região, com apresentação clara e contato rápido pelo WhatsApp.',
  },
  {
    icon: PenTool,
    title: 'Identidade visual',
    text: 'Apoio visual para deixar marca, site e comunicação com uma aparência mais consistente.',
  },
]

export default function ServicesSection() {
  const { ref, isInView } = useScrollReveal(0.12)

  return (
    <section id="servicos" className="section-shell">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 border-t border-white/10 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20">
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
          >
            <p className="section-label">Serviços</p>
            <h2 className="section-title mt-5 max-w-xl">
              Soluções digitais de alto impacto.
            </h2>
          </motion.div>

          <motion.p
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={1}
            className="max-w-md text-sm leading-7 text-white/58 lg:pt-14"
          >
            Uno design minimalista, tecnologia e estratégia para criar sites que não apenas
            ficam bonitos, mas explicam melhor o que você vende e facilitam o próximo contato.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map(service => (
            <motion.article key={service.title} variants={fadeUp} className="mono-card group min-h-[230px] p-6">
              <div className="mb-9 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/82">
                <service.icon size={18} strokeWidth={1.6} />
              </div>
              <h3 className="text-base font-medium text-white">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/50">{service.text}</p>
              <ArrowUpRight className="mt-7 text-white/42 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" size={16} />
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-normal text-white/36">
          <Boxes size={14} />
          <span>Escopo simples, visual limpo e entrega combinada antes do início.</span>
        </div>
      </div>
    </section>
  )
}
