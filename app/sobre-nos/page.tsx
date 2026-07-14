import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import { Code2, MessageCircle, Sparkles } from 'lucide-react'
import { whatsappHref, whatsappLabel } from '@/lib/contact'

export const metadata: Metadata = {
  title: 'Sobre | FORQ',
  description:
    'Conheça a FORQ, um projeto independente de design e desenvolvimento de sites para pequenos negócios.',
}

const principles = [
  {
    icon: MessageCircle,
    title: 'Conversa direta',
    text: 'Você fala com quem está criando o site. Sem camadas, sem reunião inútil e sem promessa confusa.',
  },
  {
    icon: Sparkles,
    title: 'Visual bem cuidado',
    text: 'A ideia é fazer seu negócio parecer mais confiável sem copiar modelos genéricos que todo mundo usa.',
  },
  {
    icon: Code2,
    title: 'Entrega simples de entender',
    text: 'Escopo, prazo, páginas e revisões são combinados antes para ninguém ficar perdido no meio do projeto.',
  },
]

const metrics = [
  { value: '1:1', label: 'contato direto' },
  { value: '7-14d', label: 'prazo comum' },
  { value: 'sob medida', label: 'para cada projeto' },
]

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      <Navbar />

      <section className="relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:pb-28 lg:pt-40">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="section-label">Sobre</p>
            <h1 className="section-title mt-6 max-w-3xl">
              A FORQ é pequena no tamanho e séria na intenção.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
              Meu nome é Gabriel Lunelli, Estou começando a vender sites e uso a FORQ como a marca
              do meu trabalho: criar páginas bonitas, rápidas e claras para negócios que querem
              aparecer melhor na internet sem contratar uma agência grande.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
                {whatsappLabel}
                <MessageCircle size={16} />
              </a>
              <a href="/#portfolio" className="btn-outline">
                Ver exemplos
              </a>
            </div>
          </div>

          <div className="mono-card relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />
            <p className="section-label">Essência</p>
            <p className="relative mt-6 text-2xl font-medium leading-tight text-white sm:text-3xl">
              A proposta é simples: entregar um site com aparência profissional,
              boa organização e um caminho claro para o cliente chamar você.
            </p>
            <p className="mt-6 text-sm leading-7 text-white/58">
              A FORQ existe para ser um ponto de entrada mais acessível para quem quer sair
              do improviso e ter uma presença digital melhor apresentada, sem complicar o processo.
            </p>
            <div className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {metrics.map(metric => (
                <div key={metric.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xl font-medium text-white">{metric.value}</p>
                  <p className="mt-1 text-xs leading-snug text-white/40">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="border-t border-white/10 pt-16">
            <p className="section-label">Como eu trabalho</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl">
              Sem personagem de agência gigante.
            </h2>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {principles.map(principle => (
                <article key={principle.title} className="mono-card p-6 sm:p-7">
                  <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white">
                    <principle.icon size={19} strokeWidth={1.6} />
                  </div>
                  <h3 className="text-lg font-medium text-white">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/58">{principle.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
