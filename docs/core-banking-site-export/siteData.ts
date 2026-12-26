// Website copy and data for VaPicha (edit COMPANY to set real contact details).
import {
  ShieldCheck, Cloud, Landmark, Zap, BarChart3, Users, Smartphone, Receipt, Building2, Globe, Scale, Wallet,
  BadgeCheck, Layers, Lock, Handshake, Lightbulb, HeartHandshake, Target, MessagesSquare,
  ClipboardCheck, HandCoins, Sunset, Bot, FileCheck2, PiggyBank, TrendingUp, MessageCircle, Link2,
  Store, Boxes, Radar, ScrollText, Calculator, Coins, DatabaseZap, HardDriveDownload, Network, type LucideIcon,
} from 'lucide-react'

export const COMPANY = {
  name: 'VaPicha',
  legalName: 'VaPicha Technologies Limited',
  product: 'VaPicha Core Banking Suite',
  tagline: 'The cloud core banking platform built for Nigerian banks',
  email: 'hello@vapicha.com',
  salesEmail: 'sales@vapicha.com',
  careersEmail: 'careers@vapicha.com',
  privacyEmail: 'privacy@vapicha.com',
  phone: '+234 (0) 700 VAPICHA',
  address: 'Victoria Island, Lagos, Nigeria',
  hours: 'Monday – Friday, 8:00am – 6:00pm WAT',
  policyDate: '1 January 2026',
}

export const NAV = [
  { to: '/site', label: 'Home', exact: true },
  { to: '/site/solutions', label: 'Solutions' },
  { to: '/site/products', label: 'Products & services' },
  { to: '/site/product', label: 'Product tour' },
  { to: '/site/about', label: 'About us' },
  { to: '/site/careers', label: 'Careers' },
  { to: '/site/contact', label: 'Contact' },
]

export const STATS = [
  { value: '35+', label: 'Integrated banking modules' },
  { value: 'AI + WhatsApp', label: 'Customer engagement built in' },
  { value: '4-eyes', label: 'Maker-checker on every sensitive action' },
  { value: '0', label: 'Servers for your bank to buy or run' },
]

export type Advantage = { icon: LucideIcon; title: string; text: string }
export const ADVANTAGES: Advantage[] = [
  { icon: Scale, title: 'Built for CBN regulation', text: 'Regulatory returns, credit provisioning, KYC tier limits, stamp duty and audit trails are native to the platform — not bolted on.' },
  { icon: Cloud, title: 'Cloud-native, zero hardware', text: 'Run every branch from a browser. No servers, no installations, no upgrade weekends — new capabilities arrive automatically.' },
  { icon: ShieldCheck, title: 'Bank-grade controls', text: 'Maker-checker approvals, role-based access, transaction 2FA (token, authenticator or email), AML monitoring and enforced day-close.' },
  { icon: Layers, title: 'One platform, every function', text: 'Core banking, lending, treasury, GL, channels, HR & payroll and analytics share one ledger — reports always agree with the books.' },
  { icon: Zap, title: 'Live in weeks', text: 'Guided configuration, batch data migration with tracers and a parallel run get you from contract to go-live fast and safely.' },
  { icon: Wallet, title: 'Subscription pricing', text: 'Predictable monthly or annual plans that grow with you. Add modules, users and branches only when you need them.' },
]

export type Solution = { id: string; icon: LucideIcon; title: string; summary: string; points: string[] }
export const SOLUTIONS: Solution[] = [
  { id: 'core', icon: Landmark, title: 'Core Banking & CASA', summary: 'Customers, KYC/BVN, current and savings accounts, products, charges and a real-time immutable ledger.', points: ['Individual, group and corporate customers with KYB', 'Configurable CASA products, fees, interest and penalties', 'NUBAN account numbers and KYC tier enforcement', 'Statements and full transaction receipts with verification codes'] },
  { id: 'operations', icon: Building2, title: 'Branch Operations', summary: 'Teller tills and vaults, cash postings, transfers, reversals and disciplined business-day control.', points: ['Till & vault management with balancing', 'Deposits, withdrawals, intra- and inter-bank transfers', 'Maker-checker reversals and backdating', 'End-of-day, end-of-week and year-end closure'] },
  { id: 'lending', icon: BadgeCheck, title: 'Lending & PFI On-lending', summary: 'Loan origination to repayment, provisioning and wholesale PFI facilities for development-finance programmes.', points: ['Loan products, schedules, restructuring and write-off', 'Prudential classification and provisioning reports', 'PFI onboarding, facilities and end-beneficiary tracking', 'Overdrafts, placements and fixed deposits'] },
  { id: 'digital', icon: Smartphone, title: 'Digital Channels', summary: 'A full mobile banking app, personal and corporate web banking, agency banking, processor card issuance and an open API for partners.', points: ['Mobile banking app for customers — balances, transfers, bills and storefront', 'AI banking assistant in the app and on the web', 'WhatsApp Banking: balance, statements and support by chat', 'Web banking with authenticator 2FA and corporate signing mandates', 'POS & agency banking, ISW/Providus card service and open API'] },
  { id: 'payments', icon: Receipt, title: 'Bills & Payments', summary: 'Bills on every channel, payment links, invoicing and a storefront for merchants.', points: ['Interswitch, eTranzact, Chams and VTPass bills routing', 'Payment links and invoicing in the office, online and in the app', 'Storefront with instant merchant settlement', 'NIBSS NIP and EasyPay interbank transfers with automatic fallback'] },
  { id: 'engagement', icon: MessagesSquare, title: 'Customer Engagement', summary: 'Reach and serve customers on the channels they already use — with an AI agent that actually knows your processes.', points: ['AI banking agent with a customisable name, icon and welcome message', 'Verify-then-answer: the agent checks phone + account before discussing balances', 'WhatsApp Banking with a keyword service menu', 'Broadcasts to individuals or customer segments over email, SMS, WhatsApp and in-app'] },
  { id: 'risk', icon: Lock, title: 'Risk, Compliance & Reporting', summary: 'AML monitoring, CBN returns and the full statutory pack — 3-Tiered KYC, AML, ICAD, NDIC, PEP and credit bureau — plus a flexible report builder.', points: ['Rule-based AML monitoring and alerts', 'CBN regulatory returns and prudential ratios', 'Seven statutory reports with one-click CSV download', 'Flexible report builder and BI dashboards'] },
  { id: 'people', icon: Users, title: 'HR & Payroll', summary: 'The full employee lifecycle on the same platform that drives banking roles and permissions.', points: ['Employees, organisation, grades and leave', 'Payroll with PAYE, pension and NHF schedules', 'Performance appraisals, training and recruitment', 'Employee relations, exits and clearance'] },
  { id: 'analytics', icon: BarChart3, title: 'Analytics & Automation', summary: 'Scheduled jobs, standing orders, alerts, dashboards — and a platform services layer that keeps the bank safe and running.', points: ['Interest accrual, dormancy and fee jobs', 'Standing orders and alert rules', 'Wallets, virtual accounts and takings management', 'System & data backup, depreciation and shareholder register', 'Active Directory sign-on and BankOne / NCube migration service'] },
]

export const SEGMENTS = [
  { title: 'Microfinance banks', text: 'Unit, state and national MFBs — each licence tier maps to a plan.' },
  { title: 'Finance companies', text: 'Lending, collections and funding lines in one place.' },
  { title: 'Cooperatives & credit unions', text: 'Member savings, contributions and loans with full transparency.' },
  { title: 'Non-interest & commercial banks', text: 'Departmental and digital-channel deployments on a modern core.' },
]

export const PLANS = [
  { name: 'Starter', price: '₦250,000', for: 'Unit MFBs going digital', features: ['Core banking & CASA', 'Teller, till & vault', 'GL & financial accounting', 'Regulatory reporting', '10 users · 1 branch'] },
  { name: 'Growth', price: '₦600,000', for: 'State MFBs scaling up', featured: true, features: ['Everything in Starter', 'Loans, savings & investments', 'Agency banking & cards', 'Payment links, invoicing & storefront', 'AI agent, WhatsApp Banking & broadcasts', 'AML monitoring & BI', '40 users · 5 branches'] },
  { name: 'Enterprise', price: '₦1,200,000', for: 'National MFBs & banks', features: ['Every module', 'Card Service (ISW & Providus) and wallets', 'HR & payroll, PFI lending, marketplace', 'Migration service, backup & report builder', 'Priority support', '150 users · 25 branches'] },
]

export const VALUES = [
  { icon: HeartHandshake, title: 'Integrity', text: 'We handle other people’s money and data. We do what we say, and we say what we do.' },
  { icon: Target, title: 'Customer obsession', text: 'Our customers’ regulators, auditors and depositors are our customers too.' },
  { icon: Lightbulb, title: 'Craft', text: 'Banking software should be precise, fast and pleasant to use. We sweat the details.' },
  { icon: Handshake, title: 'Partnership', text: 'We succeed only when the banks we serve grow — financially and in capability.' },
]

export const MILESTONES = [
  { year: 'Founded', text: 'Started by bankers and engineers frustrated by legacy cores in Nigerian microfinance.' },
  { year: 'Core launch', text: 'Core banking, teller, GL and CBN reporting go live for the first institutions.' },
  { year: 'Expansion', text: 'Lending, PFI on-lending, agency banking, HR & payroll and BI added to the platform.' },
  { year: 'Digital', text: 'Web banking, bills payment, switch integrations and transaction 2FA launched.' },
  { year: 'Everywhere', text: 'Mobile banking app, AI banking agent, WhatsApp Banking, card service and payment links shipped — with the platform speaking English, Yoruba, Hausa and Igbo.' },
]

export type Job = { id: string; title: string; team: string; location: string; type: string; summary: string; requirements: string[] }
export const JOBS: Job[] = [
  { id: 'se-backend', title: 'Senior Software Engineer, Core Ledger', team: 'Engineering', location: 'Lagos / Hybrid', type: 'Full-time', summary: 'Own the posting engine, reversals and GL integrity that thousands of daily transactions depend on.', requirements: ['5+ years building transactional systems', 'Strong SQL and TypeScript', 'Experience with financial ledgers or payments is a plus'] },
  { id: 'fe-engineer', title: 'Frontend Engineer', team: 'Engineering', location: 'Lagos / Remote (Nigeria)', type: 'Full-time', summary: 'Build fast, accessible screens for tellers, credit officers and bank customers.', requirements: ['3+ years with React and TypeScript', 'An eye for clean, usable interfaces', 'Comfort with data-heavy tables and forms'] },
  { id: 'implementation', title: 'Implementation Consultant', team: 'Customer Success', location: 'Lagos, Abuja or Port Harcourt', type: 'Full-time', summary: 'Lead bank go-lives: configuration, data migration, training and parallel runs.', requirements: ['Banking operations or core banking experience', 'Strong understanding of CBN requirements', 'Excellent communication and training skills'] },
  { id: 'sales-exec', title: 'Enterprise Sales Executive', team: 'Sales', location: 'Lagos / Field', type: 'Full-time', summary: 'Win microfinance and finance-company customers across Nigeria.', requirements: ['Track record selling software to financial institutions', 'Relationships with MFB executives', 'Consultative, numbers-driven approach'] },
  { id: 'compliance', title: 'Information Security & Compliance Analyst', team: 'Risk', location: 'Lagos', type: 'Full-time', summary: 'Run our integrated management system, audits and data-protection programme.', requirements: ['Experience with ISO 27001 or similar frameworks', 'Knowledge of the NDPA 2023', 'Attention to detail and documentation'] },
]

export const PERKS = ['Competitive salary and annual bonus', 'HMO for you and your family', 'Pension and learning budget', 'Hybrid working and modern equipment', 'Meaningful work powering financial inclusion']

export const FOOTER_LINKS = {
  company: [{ to: '/site/about', label: 'About us' }, { to: '/site/careers', label: 'Careers' }, { to: '/site/contact', label: 'Contact' }],
  platform: [{ to: '/site/solutions', label: 'Solutions' }, { to: '/site/product', label: 'Product tour' }, { to: '/site/solutions#pricing', label: 'Pricing' }],
  legal: [{ to: '/site/legal/privacy', label: 'Privacy policy' }, { to: '/site/legal/cookies', label: 'Cookie policy' }, { to: '/site/legal/ims', label: 'IMS policy' }],
}

export { Globe }

// ---- Full product & service catalogue (grouped, sales-facing) ----------------
export type CatalogGroup = { id: string; label: string; blurb: string; items: { name: string; icon: LucideIcon; text: string; features: string[]; tag?: 'New' | 'Popular' }[] }

export const CATALOG: CatalogGroup[] = [
  {
    id: 'core', label: 'Core platform', blurb: 'The licensed heart of the system — customers, accounts, products and the controls that keep it all safe.',
    items: [
      { name: 'Core Banking & CASA', icon: Landmark, text: 'Customers, KYC/BVN, current and savings accounts and a real-time immutable ledger.', features: ['KYC tiers with BVN/NIN enforcement', 'Configurable products, fees & interest', 'NUBAN account numbers'], tag: 'Popular' },
      { name: 'Customers & KYB', icon: Users, text: 'Individual, group and corporate onboarding with photos, signatures and mandates.', features: ['Photo, signature & mandate documents', 'Next of kin and PEP register', 'Tier upgrades with documents'] },
      { name: 'Approval Workflow', icon: ClipboardCheck, text: 'Maker-checker on every sensitive action, with multi-stage workflow sequences.', features: ['Sequential stages & SLAs', 'Threshold-based auto-posting', 'Per-action approver roles'] },
      { name: 'Administration & Security', icon: ShieldCheck, text: 'Staff & roles, branches, branding, 2FA (token/authenticator/email) and the audit trail.', features: ['Role-based permissions', 'Transaction 2FA on every posting', 'Full audit trail'] },
    ],
  },
  {
    id: 'branch', label: 'Branch & operations', blurb: 'Disciplined cash handling and day control for every branch and till.',
    items: [
      { name: 'Teller, Till & Vault', icon: Wallet, text: 'Teller postings, deposits, withdrawals, transfers, reversals and vault balancing.', features: ['Till & vault balancing', 'Maker-checker reversals', 'Backdated postings with approval'] },
      { name: 'Takings Management', icon: HandCoins, text: 'The daily takings register per till with expected/counted reconciliation.', features: ['Automatic variance tracking', 'Investigation workflow', '14-day history'], tag: 'New' },
      { name: 'Day & Year Control', icon: Sunset, text: 'End-of-day, end-of-week and year-end closure with snapshot reports.', features: ['Balanced-day enforcement', 'Weekly balance snapshots', 'Year-end GL closure'] },
      { name: 'Business Automation', icon: Bot, text: 'Scheduled jobs, standing orders and alert rules that run the bank itself.', features: ['Interest accrual & dormancy jobs', 'Standing orders', 'Alert rules'] },
    ],
  },
  {
    id: 'lending', label: 'Lending & credit', blurb: 'Origination to recovery, plus wholesale development-finance programmes.',
    items: [
      { name: 'Loans & Credit', icon: BadgeCheck, text: 'Loan products, approval, disbursement, schedules, restructuring and write-off.', features: ['Configurable products & schedules', 'Restructuring & moratorium', 'Credit provisioning reports'], tag: 'Popular' },
      { name: 'PFI Wholesale Lending', icon: Building2, text: 'PFI onboarding, facilities, on-lending and end-beneficiary tracking.', features: ['Facility limits & rates', 'End-beneficiary management', 'Disbursement & repayment journals'] },
      { name: 'Credit Bureau Reports', icon: FileCheck2, text: 'Portfolio returns by status with principal and outstanding balances.', features: ['One-click CSV export', 'NPL & provisioning views'] },
    ],
  },
  {
    id: 'deposits', label: 'Savings & deposits', blurb: 'Everything a customer saves or locks away — and the products behind it.',
    items: [
      { name: 'Savings Plans', icon: PiggyBank, text: 'Target and locked savings with contributions, withdrawals and interest.', features: ['Goal-based savings', 'Interest postings', 'Withdrawal controls'] },
      { name: 'Fixed & Term Deposits', icon: PiggyBank, text: 'Deposit product catalogue, placements, liquidation and top-up.', features: ['Tenor options & rates', 'Pre-cashout terms', 'Automatic rollover'], tag: 'New' },
      { name: 'Investments & Placements', icon: TrendingUp, text: 'Fixed deposits, treasury bills and commercial papers with settlement.', features: ['Maturity & liquidation', 'Interest computation', 'Placement register'] },
    ],
  },
  {
    id: 'channels', label: 'Digital channels & payments', blurb: 'Where your customers meet the bank — app, web, WhatsApp, agents, cards and API.',
    items: [
      { name: 'Mobile Banking App', icon: Smartphone, text: 'A phone-first banking app for customers with balances, transfers, bills and the storefront.', features: ['Bottom-tab app with quick actions', '2FA-protected transfers', 'Test APK programme for bank users'], tag: 'New' },
      { name: 'Web Banking', icon: Globe, text: 'Personal and corporate online banking with statements, beneficiaries and mandates.', features: ['Corporate signing mandates', 'Statements & receipts', 'Daily limits by tier'] },
      { name: 'AI Support Agent', icon: Bot, text: 'An AI agent with your brand that verifies customers, then answers from live account data.', features: ['Verify-first: phone, account & OTP', 'Live balance & transaction answers', 'Customisable name, icon & welcome'], tag: 'New' },
      { name: 'WhatsApp Banking', icon: MessageCircle, text: 'Balance checks, mini statements and support over WhatsApp with a keyword menu.', features: ['BAL / STMT / TRANSFER keywords', 'Session & message log', 'Gateway readiness test'], tag: 'New' },
      { name: 'Payment Links, Invoicing & Storefront', icon: Link2, text: 'Get paid anywhere: shareable links, invoices and a merchant storefront.', features: ['Fixed or open-amount links', 'Line-item invoices', 'Storefront with instant settlement'], tag: 'New' },
      { name: 'Bills & Transfers', icon: Receipt, text: 'Airtime, data, electricity, cable, education and water — plus NIP transfers.', features: ['Interswitch, eTranzact, Chams, VTPass', 'Automatic fallback & refunds', 'Tokens on receipts'] },
      { name: 'POS & Agency Banking', icon: Store, text: 'Agent network, POS terminals, float and commission management.', features: ['Agent hierarchy & float', 'Commission schedules', 'Transaction tracking'] },
      { name: 'Card Service', icon: Boxes, text: 'In-house debit cards plus processor issuance on ISW and Providus.', features: ['Issue card per processor', 'Batch card requests', 'ISO 8583 reporting & routing'], tag: 'New' },
      { name: 'Open API', icon: Globe, text: 'Partner integration access with documented endpoints.', features: ['Documented API catalogue', 'Partner credentials'] },
    ],
  },
  {
    id: 'engagement', label: 'Customer engagement', blurb: 'Stay in front of your customers on every channel they already use.',
    items: [
      { name: 'Email, SMS & Broadcasts', icon: MessagesSquare, text: 'Templates and broadcasts to individuals or segments across four channels.', features: ['Personalised templates', 'Segment audiences', 'Delivery log'], tag: 'New' },
      { name: 'Staff Chat & Tickets', icon: MessagesSquare, text: 'Internal chat channels and customer complaint management.', features: ['Direct, branch & topic channels', 'Ticket SLAs & messages'] },
      { name: 'SME Marketplace', icon: Store, text: 'Merchants sell to bank customers with instant settlement.', features: ['Storefronts & catalogues', 'Escrow-style settlement', 'Commission income'] },
      { name: 'Nigerian Languages', icon: Globe, text: 'English, Yoruba, Hausa and Igbo across the whole system.', features: ['System-wide translation', 'Per-device choice'], tag: 'New' },
    ],
  },
  {
    id: 'risk', label: 'Risk & compliance', blurb: 'Stay ahead of CBN, NDIC and NFIU with reports generated from live data.',
    items: [
      { name: 'Transaction Monitoring & AML', icon: Radar, text: 'Rule-based monitoring, alerts and NFIU red flags.', features: ['Configurable rules', 'Alert queue', 'STR/CTR candidates'] },
      { name: 'CBN Returns & Statutory Reports', icon: ShieldCheck, text: 'CBN returns with maker-checker plus the 3-Tiered KYC, AML, ICAD, NDIC, PEP and credit-bureau pack.', features: ['7 statutory reports, CSV download', 'Prudential ratio gauges', 'Maker-checker submission'], tag: 'New' },
      { name: 'Audit Trail', icon: ScrollText, text: 'Every posting, approval and setting change recorded and searchable.', features: ['Filterable history', 'CSV export'] },
    ],
  },
  {
    id: 'finance', label: 'Finance & accounting', blurb: 'The books and the bank always agree — one ledger, one truth.',
    items: [
      { name: 'GL & Financial Accounting', icon: Landmark, text: 'Chart of accounts, single/batch journals, financial statements and year-end.', features: ['GL batches & postings', 'Income statement & balance sheet', 'Year-end closure'] },
      { name: 'Depreciation & Amortization', icon: Calculator, text: 'Straight-line depreciation runs, reversals, schedules and disposal.', features: ['Period runs & reversal', 'Net book value tracking'], tag: 'New' },
      { name: 'Shareholder Register', icon: Coins, text: 'Shareholdings, transfers and dividend declarations.', features: ['Approved transfers', 'Pro-rata dividend runs'], tag: 'New' },
    ],
  },
  {
    id: 'platform', label: 'Data, people & platform services', blurb: 'Move in safely, integrate everything and keep the platform yours.',
    items: [
      { name: 'Data Upload & Migration', icon: DatabaseZap, text: 'Eleven batch upload types plus legacy migration with tracers and validation.', features: ['Batch account & loan creation', 'Migration tracers', 'Maker-checker on loads'] },
      { name: 'Migration Service (BankOne & NCube)', icon: DatabaseZap, text: 'Connect BankOne or NCube, map fields, dry-run and load with approval.', features: ['Auto field mapping', 'Dry-run issue log', 'Approval-gated execution'], tag: 'New' },
      { name: 'System & Data Backup', icon: HardDriveDownload, text: 'Backup snapshots with archived manifests, schedules and restore requests.', features: ['Per-table census', 'Schedules & retention', 'Restore workflow'], tag: 'New' },
      { name: 'Active Directory Integration', icon: Network, text: 'Directory-backed staff sign-on with reviewed provisioning.', features: ['LDAPS connection test', 'Group-to-role mapping', 'Staged user review'], tag: 'New' },
      { name: 'HR & Payroll', icon: Users, text: 'Employees, payroll (PAYE/pension/NHF), leave, performance, recruitment and exits.', features: ['Full payroll runs', 'Appraisals & training', 'Recruitment pipeline'] },
      { name: 'BI & Flexible Reports', icon: BarChart3, text: 'Executive dashboards plus a report builder for custom extracts.', features: ['Board-level BI', 'Saved report definitions', 'CSV export'], tag: 'New' },
    ],
  },
]

export const QUOTES = [
  { text: 'We closed our books the same day we went live. Reconciliation stopped being a job title.', name: 'MD, State MFB', detail: 'Growth plan · 6 branches' },
  { text: 'The AI assistant answers balance questions for us at midnight. Our contact centre noticed.', name: 'Head of Digital, National MFB', detail: 'Enterprise plan' },
  { text: 'Migration from our old core took three weeks — with tracers we could show the regulator.', name: 'COO, Unit MFB', detail: 'Starter plan' },
]
