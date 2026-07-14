'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { fadeUp, staggerContainer, useScrollReveal } from './animations'
import { whatsappHref } from '@/lib/contact'

const projects = [
  {
    title: 'Emy Nails Studio',
    label: 'Nail designer',
    description:
      'Site para serviço local, com apresentação clara, galeria visual, depoimentos e chamada direta para agendamento.',
    href: 'https://emynails.vercel.app',
    external: true,
    image: '/portfolio/emy-nails.png',
  },
  {
    title: 'Landing page de serviço',
    label: 'Serviço local',
    description:
      'Estrutura objetiva para explicar uma oferta, destacar diferenciais e levar o visitante para uma conversa.',
    className: 'portfolio-visual-b',
  },
  {
    title: 'Site institucional',
    label: 'Profissional autônomo',
    description:
      'Página para organizar apresentação, serviços, prova visual e contato em uma experiência simples e confiável.',
    className: 'portfolio-visual-c',
  },
]

export default function ProjectsSection() {
  const { ref, isInView } = useScrollReveal(0.12)

  return (
    <section id="portfolio" className="section-shell">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 border-t border-white/10 pt-16 lg:grid-cols-[1fr_auto] lg:items-end lg:pt-20">
          <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={fadeUp}>
            <p className="section-label">Portfólio</p>
            <h2 className="section-title mt-5 max-w-xl">
              Projetos que mostram direção visual.
            </h2>
          </motion.div>

          <motion.a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="btn-outline w-fit"
          >
            Criar algo nessa linha
            <ArrowRight size={15} />
          </motion.a>
        </div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.href ?? whatsappHref}
              target="_blank"
              rel="noreferrer"
              variants={fadeUp}
              custom={index}
              className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.025] transition-colors duration-300 hover:border-white/18 hover:bg-white/[0.045]"
              whileHover={{ y: -4 }}
            >
              {project.image ? (
                <div className="relative min-h-[190px] overflow-hidden border-b border-white/10 bg-white/[0.025]">
                  <Image
                    src={project.image}
                    alt={`Preview do projeto ${project.title}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute bottom-5 left-5 rounded-full border border-white/14 bg-black/55 px-3 py-1 text-xs text-white/78 backdrop-blur">
                    {project.label}
                  </span>
                </div>
              ) : (
                <div className={`portfolio-visual ${project.className}`}>
                  <span>{project.label}</span>
                </div>
              )}

              <div className="flex min-h-[142px] flex-col justify-between p-5">
                <div>
                  <p className="text-xs uppercase tracking-normal text-white/34">
                    {project.external ? 'Projeto publicado' : 'Conceito'}
                  </p>
                  <h3 className="mt-2 text-base font-medium text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/50">{project.description}</p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-sm text-white/46 transition-colors duration-300 group-hover:text-white">
                  {project.external ? 'Ver projeto' : 'Conversar sobre algo parecido'}
                  {project.external ? <ExternalLink size={15} /> : <ArrowRight size={15} />}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
