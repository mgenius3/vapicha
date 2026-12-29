import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { SiteShell, PageHero, SectionHeading, ModuleTag } from '../site-shell';
import { CATALOG, LIVE_COUNT, SOON_COUNT } from '../catalog';

export const metadata: Metadata = { title: 'Products & services — VaPicha', description: 'Every VaPicha module in one place: core banking, branch operations, lending, deposits, digital channels, compliance, finance, HR and more.' };

const HOW = [
 { title: 'Start with the core', text: 'Accounts, teller, accounting and approvals come with every plan. So do AI support chat, email and in-app messages, the offline desk, migration, backup and the video walkthrough.' },
 { title: 'Add what you need', text: 'Switch on more modules as your institution and your strategy grow.' },
 { title: 'One set of records', text: 'A repayment posted by a teller shows in the accounts, the reports and the customer’s app.' },
 { title: 'Nothing to install', text: 'It all runs in the cloud — no servers and no upgrade weekends.' },
];

export default function ProductsPage() {
 return <SiteShell>
  <PageHero eyebrow="PRODUCTS & SERVICES" title="Everything you need." accent="On one ledger." text={`${LIVE_COUNT} connected modules, from core banking to digital loans, with ${SOON_COUNT} more on the way. Start with what you need today and switch on the rest as you grow.`}/>
  <nav className="product-subnav" aria-label="Catalogue sections"><div className="container">{CATALOG.map(g=><a key={g.id} href={'#'+g.id}>{g.label.split(' & ')[0]}</a>)}</div></nav>

  {CATALOG.map((g,i)=><section key={g.id} id={g.id} className={'page-section feature-row'+(i%2?' alt':'')}><div className="container">
   <SectionHeading eyebrow={`0${i+1} · ${g.items.length} MODULES`} title={g.label} text={g.blurb}/>
   <div className="page-grid g3">{g.items.map(m=><article key={m.name} className={'page-card module-card'+(m.tag==='Soon'?' soon':'')}>
    <div className="module-top"><span className="page-icon"><m.icon size={22}/></span><ModuleTag tag={m.tag}/></div>
    <h3>{m.name}</h3><p>{m.text}</p><ul className="page-checks">{m.features.map(f=><li key={f}><Check size={13}/>{f}</li>)}</ul>
   </article>)}</div>
  </div></section>)}

  <section className="page-section alt"><div className="container">
   <SectionHeading eyebrow="HOW IT FITS TOGETHER" title="One platform, one ledger," accent="zero patchwork." center/>
   <div className="page-grid g4">{HOW.map(h=><div key={h.title} className="segment"><h3>{h.title}</h3><p>{h.text}</p></div>)}</div>
   <div className="page-inline-cta"><p>Not sure which modules you need?</p><Link className="button" href="/contact">Book a demo <ArrowUpRight size={16}/></Link></div>
  </div></section>
 </SiteShell>;
}
