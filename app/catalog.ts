// The full module catalogue, adapted from the core banking app's website export
// (docs/core-banking-site-export/siteData.ts, CATALOG). Shown on /products and previewed on the home page.
// Not connected to an outside provider yet: WhatsApp Banking, Payment Links & Invoicing, Virtual Accounts, Card Service, Active Directory.
import {
  ShieldCheck, Landmark, Users, ClipboardCheck, Wallet, HandCoins, Sunset, Bot, BadgeCheck, Building2, FileCheck2,
  PiggyBank, TrendingUp, Smartphone, Globe, MessageCircle, Link2, Receipt, Store, CreditCard, Code2, MessagesSquare,
  Languages, Radar, ScrollText, Calculator, Coins, DatabaseZap, HardDriveDownload, Network, BarChart3, Upload,
  GitCompareArrows, WifiOff, WalletCards, Hash, Database, Newspaper, BookOpen, FileSpreadsheet, Fingerprint, type LucideIcon,
} from 'lucide-react';

export type Module = { name: string; icon: LucideIcon; text: string; features: string[]; tag?: 'New' | 'Popular' };
export type CatalogGroup = { id: string; label: string; blurb: string; items: Module[] };

export const CATALOG: CatalogGroup[] = [
  { id: 'core', label: 'Core platform', blurb: 'The heart of the system — customers, accounts, products and the controls that keep it all safe.', items: [
    { name: 'Core Banking & Accounts', icon: Landmark, text: 'Customers, KYC/BVN, current and savings accounts and a real-time ledger.', features: ['KYC tiers with BVN/NIN checks', 'Configurable products, fees and interest', 'NUBAN account numbers'], tag: 'Popular' },
    { name: 'Customers & KYB', icon: Users, text: 'Individual, group and corporate onboarding with photos, signatures and mandates.', features: ['Photo, signature and mandate documents', 'Next of kin and PEP flags', 'Tier upgrades with documents'] },
    { name: 'Approval Workflow', icon: ClipboardCheck, text: 'Maker-checker on every sensitive action, with multi-stage approval for loans.', features: ['Two-person approval on sensitive actions', 'Configurable loan approval stages', 'Per-action approver roles'] },
    { name: 'Administration & Security', icon: ShieldCheck, text: 'Staff and roles, branches, branding, two-factor authentication and the audit trail.', features: ['Role-based permissions', 'Two-factor authentication on postings', 'Full audit trail'] },
  ] },
  { id: 'branch', label: 'Branch & operations', blurb: 'Disciplined cash handling and day control for every branch and till.', items: [
    { name: 'Teller, Till & Vault', icon: Wallet, text: 'Deposits, withdrawals, transfers, reversals and vault balancing.', features: ['Till and vault balancing', 'Maker-checker reversals', 'Backdated postings with approval'] },
    { name: 'Takings Management', icon: HandCoins, text: 'A daily takings register for each till, comparing expected and counted cash.', features: ['Automatic variance tracking', 'Investigation workflow', 'Reconciliation sign-off'], tag: 'New' },
    { name: 'Day & Year Control', icon: Sunset, text: 'End-of-day, end-of-week and year-end closure with snapshot reports.', features: ['Balanced-day enforcement', 'Weekly balance snapshots', 'Year-end closure'] },
    { name: 'Offline Desk', icon: WifiOff, text: 'Keep serving customers when the internet drops. Work is saved on the computer and posted when the connection returns.', features: ['Deposits, withdrawals and transfers', 'New customers captured offline', 'Usual checks before anything is posted'], tag: 'New' },
    { name: 'Business Automation', icon: Bot, text: 'Scheduled jobs, standing orders and alert rules that keep operations running.', features: ['Interest accrual and dormancy jobs', 'Standing orders', 'Alert rules'] },
  ] },
  { id: 'lending', label: 'Lending & credit', blurb: 'Origination to recovery, plus wholesale development-finance programmes.', items: [
    { name: 'Loans & Credit', icon: BadgeCheck, text: 'Loan products, approval, disbursement, schedules, restructuring and write-off.', features: ['Configurable products and schedules', 'Step-by-step approvals and staff checklists', 'Provisioning reports'], tag: 'Popular' },
    { name: 'Digital Loans', icon: Smartphone, text: 'Customers apply for, accept and repay loans themselves in the mobile app.', features: ['Limits by KYC tier', 'Credit score on every application', 'Two-factor acceptance and repayment'], tag: 'New' },
    { name: 'PFI Wholesale Lending', icon: Building2, text: 'PFI onboarding, facilities, on-lending and end-beneficiary tracking.', features: ['Facility limits and rates', 'End-beneficiary management', 'Disbursement and repayment journals'] },
    { name: 'Credit Bureau Reports', icon: FileCheck2, text: 'Portfolio returns by status with principal and outstanding balances.', features: ['CSV export', 'Non-performing loan and provisioning views'] },
  ] },
  { id: 'deposits', label: 'Savings & deposits', blurb: 'Everything a customer saves or locks away — and the products behind it.', items: [
    { name: 'Savings Plans', icon: PiggyBank, text: 'Target and locked savings with contributions, withdrawals and interest.', features: ['Goal-based savings', 'Interest postings', 'Withdrawal controls'] },
    { name: 'Customer Wallets', icon: WalletCards, text: 'Let customers set money aside from their account in a named wallet.', features: ['Daily limit on each wallet', 'Freeze or close at any time', 'Two-factor check on every movement'], tag: 'New' },
    { name: 'Fixed & Term Deposits', icon: Landmark, text: 'A deposit product catalogue with your own tenors, rates and terms.', features: ['Tenor options and rates', 'Early-liquidation terms', 'Interest at maturity, monthly or upfront'], tag: 'New' },
    { name: 'Investments & Placements', icon: TrendingUp, text: 'Fixed deposits, treasury bills and commercial papers with settlement.', features: ['Maturity and liquidation', 'Interest computation', 'Placement register'] },
  ] },
  { id: 'channels', label: 'Digital channels & payments', blurb: 'Where your customers meet you — app, web, agents, cards and API.', items: [
    { name: 'Mobile Banking App', icon: Smartphone, text: 'A phone-first banking app with balances, transfers, bills, statements and loans.', features: ['Quick actions from the home tab', 'Transfers protected by 2FA', 'Beneficiaries and statements'], tag: 'New' },
    { name: 'Internet Banking', icon: Globe, text: 'Personal and corporate online banking with statements, beneficiaries and mandates.', features: ['Corporate signing mandates', 'Statements and receipts', 'Daily limits by tier'] },
    { name: 'Bills & Transfers', icon: Receipt, text: 'Airtime, data, electricity, cable, education and water — plus interbank transfers.', features: ['Leading Nigerian billers', 'Automatic refunds if a payment fails', 'Tokens on receipts'] },
    { name: 'POS & Agency Banking', icon: Store, text: 'Agent network, POS terminals, float and commission management.', features: ['Agent hierarchy and float', 'Commission schedules', 'Transaction tracking'] },
    { name: 'Open API', icon: Code2, text: 'Partner integration access with documented endpoints.', features: ['Documented API catalogue', 'Partner credentials'] },
    { name: 'AI Support Agent', icon: Bot, text: 'An assistant with your own brand that shows customers and staff how to use the system. It never sees accounts or balances.', features: ['Step-by-step answers to “how do I” questions', 'Conversations your team can review', 'Your own name, icon and welcome'], tag: 'New' },
    { name: 'WhatsApp Banking', icon: MessageCircle, text: 'Balance checks, mini statements and support over WhatsApp with a keyword menu.', features: ['Simple keyword menu', 'Session and message log'] },
    { name: 'Payment Links & Invoicing', icon: Link2, text: 'Get paid anywhere with shareable links and itemised invoices.', features: ['Fixed or open-amount links', 'Line-item invoices', 'Scan-to-pay QR codes'] },
    { name: 'Virtual Accounts', icon: Hash, text: 'Account numbers for collections, issued through a payment provider or sponsor bank.', features: ['Numbers linked to a customer', 'Requests prepared by your staff'] },
    { name: 'Card Service', icon: CreditCard, text: 'Debit card issuance and management through leading card processors.', features: ['Single and batch card requests', 'Card limits and status', 'Transaction routing and reports'] },
  ] },
  { id: 'engagement', label: 'Customer engagement', blurb: 'Stay in front of your customers on the channels they already use.', items: [
    { name: 'Email & In-app Messages', icon: MessagesSquare, text: 'Templates and broadcasts to one customer or a whole segment.', features: ['Personalised templates', 'Segment audiences', 'Delivery log'], tag: 'New' },
    { name: 'Staff Chat & Tickets', icon: MessageCircle, text: 'Internal chat channels and customer complaint management.', features: ['Direct, branch and topic channels', 'Ticket tracking and messages'] },
    { name: 'SME Marketplace', icon: Store, text: 'Merchants run storefronts and sell to your customers.', features: ['Storefronts and catalogues', 'Order management', 'Commission income'] },
    { name: 'Nigerian Languages', icon: Languages, text: 'Menus, buttons and common labels in English, Yoruba, Hausa and Igbo.', features: ['Switch language at any time', 'Set separately on each device'], tag: 'New' },
    { name: 'Industry & Regulator News', icon: Newspaper, text: 'Share industry and regulator updates with all your staff, and see who has read them.', features: ['Every member of staff is notified', 'Staff confirm they have read it', 'Comments on each update'] },
  ] },
  { id: 'risk', label: 'Risk & compliance', blurb: 'Stay ahead of your regulators with reports generated from live data.', items: [
    { name: 'Transaction Monitoring & AML', icon: Radar, text: 'Rule-based monitoring, alerts and red flags for review.', features: ['Configurable rules', 'Alert queue', 'Suspicious transaction candidates'] },
    { name: 'Regulatory & Statutory Reports', icon: ShieldCheck, text: 'Returns with maker-checker, plus KYC, AML, ICAD, NDIC, PEP and credit bureau reports.', features: ['Seven statutory reports as CSV', 'ICAD upload file in the official layout', 'Prudential ratio gauges'] },
    { name: 'CBN Monthly Return', icon: FileSpreadsheet, text: 'Fills the CBN’s own Excel form for microfinance banks from your ledger.', features: ['Lists what to fix before you file', 'Your changes to a figure are recorded', 'Download as Excel'], tag: 'New' },
    { name: 'BVN & NIN Verification', icon: Fingerprint, text: 'Check a BVN or NIN and compare it with the customer’s record.', features: ['Name, date of birth and phone compared', 'Check people before they open an account', 'History of every check'], tag: 'New' },
    { name: 'Audit Trail', icon: ScrollText, text: 'Every posting, approval and setting change recorded and searchable.', features: ['Filterable history', 'CSV export'] },
  ] },
  { id: 'finance', label: 'Finance & accounting', blurb: 'The books and the bank always agree — one ledger, one truth.', items: [
    { name: 'GL & Financial Accounting', icon: Landmark, text: 'Chart of accounts, single and batch journals, financial statements and year-end.', features: ['Batches and postings', 'Income statement and balance sheet', 'Year-end closure'] },
    { name: 'Auto-Reconciliation', icon: GitCompareArrows, text: 'Match external statements against your ledger and clear the exceptions.', features: ['Matching by reference, amount and date', 'Manual matching and adjustments', 'Batch close'], tag: 'New' },
    { name: 'Depreciation', icon: Calculator, text: 'Straight-line depreciation runs, reversals, schedules and disposal.', features: ['Period runs and reversal', 'Net book value tracking'], tag: 'New' },
    { name: 'Shareholder Register', icon: Coins, text: 'Shareholdings, transfers and dividend declarations.', features: ['Approved transfers', 'Pro-rata dividends'], tag: 'New' },
  ] },
  { id: 'platform', label: 'Data, people & platform', blurb: 'Move in safely, run your people and see the whole picture.', items: [
    { name: 'Data Upload', icon: Upload, text: 'Batch uploads for customers, accounts, loans and balances, with validation.', features: ['Batch account and loan creation', 'Validation before loading', 'Maker-checker on loads'] },
    { name: 'HR & Payroll', icon: Users, text: 'Employees, payroll, leave, performance, recruitment and exits.', features: ['PAYE, pension and NHF', 'Appraisals and training', 'Recruitment pipeline'] },
    { name: 'BI & Flexible Reports', icon: BarChart3, text: 'Executive dashboards plus a report builder for custom extracts.', features: ['Board-level dashboards', 'Saved report definitions', 'CSV export'], tag: 'New' },
    { name: 'Core Migration Service', icon: DatabaseZap, text: 'Bring in files exported from BankOne, NCube or another system, match the columns, test and load.', features: ['Column matching for CSV exports', 'Dry run that lists what to fix', 'Checked row by row before loading'], tag: 'New' },
    { name: 'System & Data Backup', icon: HardDriveDownload, text: 'Full copies of your database, made on demand or every day.', features: ['Daily schedule with your own retention', 'Every backup read back before it counts', 'Downloads need a second factor'], tag: 'New' },
    { name: 'Your Own Database', icon: Database, text: 'Each institution’s records stay in a separate database, on our hosting or on your own server.', features: ['Never shared with another institution', 'Setup guide for your IT team', 'Encrypted connection'], tag: 'New' },
    { name: 'User Manual & Video Walkthrough', icon: BookOpen, text: 'Help built into the system, from a full manual to a guided tour of the screens.', features: ['Instructions for each screen', 'Tour with voice and captions'] },
    { name: 'Active Directory', icon: Network, text: 'Directory-backed staff sign-on with reviewed provisioning.', features: ['Group-to-role mapping', 'Staged user review'] },
  ] },
];

export const MODULE_COUNT = CATALOG.flatMap(g => g.items).length;
