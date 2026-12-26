// Website home: hero with product shots, proof numbers, the AI/engagement spotlight,
// a catalogue preview, advantages, solutions overview and quotes — built to sell the
// full platform.
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Bot, MessageCircle, Smartphone, Link2, Sparkles } from 'lucide-react'
import { ADVANTAGES, CATALOG, COMPANY, QUOTES, SEGMENTS, SOLUTIONS, STATS } from './siteData'
import { Container, CtaBand, Eyebrow, GhostButton, GoldButton, SectionHeading } from './ui'
import { AssistantShot, DashboardShot, MobileAppShot } from './screens/Shots'

export default function SiteHome() {
  const total = CATALOG.reduce((s, g) => s + g.items.length, 0)
  return (
    <>
      {/* Hero */}
      <section className="vp-navy vp-hero-pattern overflow-hidden">
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
          <div className="space-y-6">
            <Eyebrow onNavy>Core banking · Payments · Digital channels · AI</Eyebrow>
            <h1 className="vp-serif text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">Banking infrastructure worthy of the trust your customers place in you.</h1>
            <p className="vp-on-navy-muted max-w-xl text-lg leading-relaxed">{COMPANY.product} runs your entire institution — customers, accounts, lending, payments, compliance, engagement and people — on one secure, cloud platform built for Nigerian regulation.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <GoldButton to="/site/contact">Book a demo</GoldButton>
              <GhostButton to="/site/products">Explore all {total} modules</GhostButton>
            </div>
            <ul className="vp-on-navy-muted grid gap-2 pt-2 text-sm sm:grid-cols-2">
              {['CBN-ready returns & provisioning', 'Mobile app, AI agent & WhatsApp banking', 'Transaction 2FA & maker-checker', 'Live in weeks, not months'].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="vp-gold-text h-4 w-4" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-xl bg-white/5" aria-hidden="true" />
            <div className="relative grid gap-4">
              <DashboardShot />
              <div className="mx-auto -mt-10 w-40 rotate-2 drop-shadow-2xl lg:absolute lg:-bottom-10 lg:-left-12 lg:mt-0 lg:w-44"><MobileAppShot /></div>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <Container className="grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="border-l-2 vp-gold-border pl-4">
              <p className="vp-serif text-3xl font-semibold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* AI & engagement spotlight */}
      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <SectionHeading eyebrow="The 2026 release" title="An AI agent that actually knows your bank" text="Meet the assistant your customers chat with at midnight and your staff lean on all day — verified, accurate and completely on-brand." />
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Bot, title: 'AI banking agent', text: 'Floating on every customer page. Verifies phone, account and an OTP — then answers balances and transactions from live data.' },
                { icon: MessageCircle, title: 'WhatsApp Banking', text: 'BAL, STMT, TRANSFER — a keyword menu that works the day you switch it on.' },
                { icon: Smartphone, title: 'Mobile banking app', text: 'A phone-first app your bank can ship as a test APK today.' },
                { icon: Link2, title: 'Payment links & storefront', text: 'Invoicing and merchants, in the office, online and in the app.' },
              ].map((f) => (
                <div key={f.title} className="rounded-lg border border-border bg-card p-4">
                  <f.icon className="vp-gold-text h-5 w-5" />
                  <p className="mt-2 text-sm font-semibold">{f.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{f.text}</p>
                </div>
              ))}
            </div>
            <Link to="/site/products#engagement" className="vp-gold-text inline-flex items-center gap-1 text-sm font-semibold hover:underline">See customer engagement <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <AssistantShot />
        </Container>
      </section>

      {/* Catalogue preview */}
      <section className="bg-muted/40 py-20">
        <Container className="space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Full catalogue" title={`${total} products & services on one platform`} text="Licensed per module. Start with the core and switch on the rest as you grow." />
            <Link to="/site/products" className="vp-gold-text flex items-center gap-1 text-sm font-semibold hover:underline">Browse the catalogue <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATALOG.map((g) => (
              <Link key={g.id} to={`/site/products#${g.id}`} className="group rounded-lg border border-border bg-card p-5 transition-shadow hover:shadow-retool-md">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{g.label}</p>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">{g.items.length}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{g.blurb}</p>
                <span className="vp-gold-text mt-3 inline-flex items-center gap-1 text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100">Explore <ArrowRight className="h-3 w-3" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Advantages */}
      <section className="py-20">
        <Container className="space-y-12">
          <SectionHeading eyebrow="Why VaPicha" title="The advantages of a modern, purpose-built core" text="We combined deep Nigerian banking know-how with modern engineering, so your team spends its time serving customers — not reconciling systems." />
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((a) => (
              <div key={a.title} className="space-y-3 bg-card p-7">
                <span className="vp-gold-soft inline-flex h-11 w-11 items-center justify-center rounded-sm"><a.icon className="vp-gold-text h-5 w-5" /></span>
                <h3 className="vp-serif text-xl font-semibold">{a.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Solutions */}
      <section className="border-y border-border bg-card py-20">
        <Container className="space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Solutions" title="Everything a bank needs, on one ledger" />
            <Link to="/site/solutions" className="vp-gold-text flex items-center gap-1 text-sm font-semibold hover:underline">All solutions <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS.map((s) => (
              <Link key={s.id} to={`/site/solutions#${s.id}`} className="group space-y-3 rounded-lg border border-border bg-background p-6 transition-shadow hover:shadow-retool-md">
                <s.icon className="h-6 w-6 text-foreground" />
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                <span className="vp-gold-text inline-flex items-center gap-1 text-xs font-semibold">Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Quotes */}
      <section className="py-20">
        <Container className="space-y-10">
          <SectionHeading eyebrow="What banks tell us" title="Outcomes, in their words" center />
          <div className="grid gap-5 md:grid-cols-3">
            {QUOTES.map((q) => (
              <figure key={q.name} className="space-y-3 rounded-lg border border-border bg-card p-6">
                <Sparkles className="vp-gold-text h-4 w-4" />
                <blockquote className="text-sm leading-relaxed text-foreground">“{q.text}”</blockquote>
                <figcaption className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">{q.name}</span> · {q.detail}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Segments */}
      <section className="border-y border-border bg-card py-20">
        <Container className="space-y-10">
          <SectionHeading eyebrow="Who we serve" title="Designed for the institutions that power inclusion" center />
          <div className="grid gap-6 md:grid-cols-4">
            {SEGMENTS.map((s) => (
              <div key={s.title} className="space-y-2 border-t-2 vp-gold-border pt-4">
                <h3 className="vp-serif text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
          <figure className="mx-auto max-w-3xl space-y-4 pt-6 text-center">
            <blockquote className="vp-serif text-2xl leading-snug text-foreground">“Our returns now come straight from the ledger, every posting needs a second factor, and new branches open on a subscription — not a server room.”</blockquote>
            <figcaption className="text-sm text-muted-foreground">The outcome we design for, at every bank we serve</figcaption>
          </figure>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
