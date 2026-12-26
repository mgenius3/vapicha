// Products & services: the full VaPicha catalogue, grouped for buyers — every module,
// what it does and why it matters, with a sticky category nav.
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { CATALOG, COMPANY } from './siteData'
import { Container, CtaBand, PageHero, SectionHeading } from './ui'
import { cn } from '../../lib/shadcn/utils'

export default function SiteProducts() {
  const total = CATALOG.reduce((s, g) => s + g.items.length, 0)
  return (
    <>
      <PageHero
        eyebrow="Products & services"
        title={`Everything a bank needs — ${total} modules, one ledger`}
        text="From core banking to an AI agent that answers customers on WhatsApp and in the app. Licensed per module, live in weeks, and priced to grow with your institution."
      >
        <div className="flex flex-wrap gap-2 pt-2">
          {CATALOG.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border border-white/30 px-3 py-1 text-xs text-white/90 transition-colors hover:bg-white/10">
              {g.label} · {g.items.length}
            </a>
          ))}
        </div>
      </PageHero>

      <nav className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur" aria-label="Catalogue sections">
        <Container className="flex gap-6 overflow-x-auto py-3 text-sm">
          {CATALOG.map((g) => <a key={g.id} href={`#${g.id}`} className="shrink-0 text-muted-foreground hover:text-foreground">{g.label}</a>)}
        </Container>
      </nav>

      {CATALOG.map((g, gi) => (
        <section key={g.id} id={g.id} className={cn('scroll-mt-32 py-16 sm:py-20', gi % 2 === 1 && 'bg-muted/40')}>
          <Container className="space-y-8">
            <SectionHeading eyebrow={`${String(gi + 1).padStart(2, '0')} · ${g.items.length} module${g.items.length > 1 ? 's' : ''}`} title={g.label} text={g.blurb} />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {g.items.map((m) => (
                <article key={m.name} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-retool-md">
                  <div className="flex items-start justify-between gap-2">
                    <span className="vp-gold-soft inline-flex h-10 w-10 items-center justify-center rounded-sm"><m.icon className="vp-gold-text h-5 w-5" /></span>
                    {m.tag ? (
                      <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                        m.tag === 'New' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground')}>{m.tag}</span>
                    ) : null}
                  </div>
                  <h3 className="font-semibold leading-snug">{m.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                  <ul className="mt-auto space-y-1.5 text-xs text-muted-foreground">
                    {m.features.map((f) => <li key={f} className="flex gap-1.5"><Check className="vp-gold-text mt-0.5 h-3 w-3 shrink-0" />{f}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="border-t border-border py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <SectionHeading eyebrow="How it fits together" title="One licence, one ledger, zero patchwork" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Every module above runs on the same core, so a loan repayment posted by a teller is in the financial statements, the regulatory returns, the customer's mobile app and the AI agent's answers at the same moment. Pick the modules you need today; switch the others on when you're ready.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/site/contact" className="vp-gold-bg inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold hover:opacity-90">Book a demo <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/site/solutions#pricing" className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-2.5 text-sm font-semibold hover:bg-accent">See pricing</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Included in every plan', 'Core banking, approvals, day control and the workflow engine are never an extra cost.'],
              ['Add-on pricing', 'Optional modules are priced monthly — add or drop them as your strategy changes.'],
              ['Licence key activation', 'Your modules switch on the moment a licence key is applied.'],
              [`${COMPANY.product}`, 'Runs in the cloud — no servers, no upgrade weekends, ever.'],
            ].map(([h, t]) => (
              <div key={h} className="rounded-lg border border-border bg-card p-5">
                <p className="text-sm font-semibold">{h}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Not sure which modules you need?" text="Tell us about your institution and we'll map the catalogue to your licence tier in one call." />
    </>
  )
}
