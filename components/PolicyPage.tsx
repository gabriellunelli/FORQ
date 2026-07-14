import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'

type PolicySection = {
  title: string
  paragraphs?: string[]
  items?: string[]
}

type PolicyPageProps = {
  eyebrow: string
  title: string
  description: string
  updatedAt: string
  sections: PolicySection[]
  children?: React.ReactNode
}

export default function PolicyPage({
  eyebrow,
  title,
  description,
  updatedAt,
  sections,
  children,
}: PolicyPageProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      <Navbar />

      <section className="relative isolate overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:pb-24 lg:pt-40">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />

        <div className="relative mx-auto max-w-4xl">
          <p className="section-label">{eyebrow}</p>
          <h1 className="section-title mt-6 max-w-3xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
            {description}
          </p>
          <p className="mt-6 text-xs uppercase tracking-normal text-white/38">
            Última atualização: {updatedAt}
          </p>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="space-y-4 border-t border-white/10 pt-10 sm:pt-14">
            {sections.map(section => (
              <article key={section.title} className="mono-card p-6 sm:p-8">
                <h2 className="text-xl font-medium text-white">{section.title}</h2>

                {section.paragraphs?.map(paragraph => (
                  <p key={paragraph} className="mt-4 text-sm leading-7 text-white/60">
                    {paragraph}
                  </p>
                ))}

                {section.items && (
                  <ul className="mt-5 space-y-3 text-sm leading-7 text-white/60">
                    {section.items.map(item => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-3 h-1 w-1 flex-shrink-0 rounded-full bg-white/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          {children && <div className="mt-6">{children}</div>}
        </div>
      </section>

      <Footer />
    </main>
  )
}
