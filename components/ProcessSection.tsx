'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, useScrollReveal } from './animations'

const steps = [
  {
    number: '1',
    title: 'Descoberta',
    text: 'Entendo seu negócio, objetivo, público e referências antes de desenhar qualquer tela.',
  },
  {
    number: '2',
    title: 'Planejamento',
    text: 'Defino estrutura, seções, mensagem principal e caminho de contato com foco em clareza.',
  },
  {
    number: '3',
    title: 'Desenvolvimento',
    text: 'Desenvolvo com código limpo, responsividade e apoio de IA para acelerar tarefas repetitivas sem perder cuidado nos detalhes.',
  },
  {
    number: '4',
    title: 'Entrega',
    text: 'Publico o projeto, faço os ajustes combinados e deixo orientações para uso do site.',
  },
]

export default function ProcessSection() {
  const { ref, isInView } = useScrollReveal(0.12)

  return (
    <section id="processo" className="section-shell">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 border-t border-white/10 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20">
          <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={fadeUp}>
            <p className="section-label">Processo</p>
            <h2 className="section-title mt-5 max-w-2xl">
              Um processo claro. Resultado bem guiado.
            </h2>
          </motion.div>

          <motion.p
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={1}
            className="max-w-md text-sm leading-7 text-white/58 lg:pt-14"
          >
            A ideia é simples: tirar o projeto do improviso, alinhar expectativas desde o começo
            e entregar uma página que faça sentido para o seu momento.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="relative mt-14 grid gap-6 md:grid-cols-4"
        >
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-white/10 md:block" />

          {steps.map((step, index) => (
            <motion.article key={step.title} variants={fadeUp} custom={index} className="relative">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/14 bg-black text-sm text-white">
                {step.number}
              </div>
              <h3 className="text-base font-medium text-white">{step.title}</h3>
              <p className="mt-4 max-w-[15rem] text-sm leading-7 text-white/50">{step.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
