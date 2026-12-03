'use client';
// Open roles loaded from the core banking HR API, with an "Apply now" dialog that submits to the same API.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Briefcase, CalendarClock, MapPin, Send, X } from 'lucide-react';
import { SectionHeading } from '../site-shell';
import { FormStatus, Honeypot } from '../demo-form';
import { applyForVacancy, formatClosingDate, formatEmploymentType, listVacancies, type Vacancy } from './vacancies-api';

function ApplyForm({ job }: { job: Vacancy }) {
 const [state, setState] = useState<'idle'|'sending'|'sent'|'error'>('idle');
 const [error, setError] = useState('');
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  const field = (name: string) => String(new FormData(form).get(name) ?? '').trim();
  setState('sending');
  try {
   if (field('website')) throw new Error('Your application could not be sent.');
   await applyForVacancy({ vacancyId: job.id, fullName: field('fullName'), email: field('email'), phone: field('phone'), profileUrl: field('profileUrl'), motivation: field('motivation') });
   setState('sent'); form.reset();
  } catch (err) { setState('error'); setError(err instanceof Error ? err.message : 'Your application could not be sent. Please try again.'); }
 }
 return <form onSubmit={submit}>
  <div className="form-grid">
   <label>Full name<input name="fullName" autoComplete="name" required maxLength={150}/></label>
   <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
   <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
   <label>LinkedIn or portfolio<input name="profileUrl" type="url" placeholder="https://" maxLength={300}/></label>
   <label className="full-width">Why this role?<textarea name="motivation" rows={4} maxLength={5000}/></label>
  </div>
  <p className="form-note">By applying, you agree to VaPicha processing your details as described in our <Link href="/legal/privacy">Privacy Policy</Link>. Please email your CV to <a href="mailto:hello@vapicha.africa">hello@vapicha.africa</a> quoting “{job.title}”{job.ref?` (${job.ref})`:''}.</p>
  <Honeypot/>
  <button className="button" type="submit" disabled={state==='sending'}>{state==='sending'?'Sending…':'Submit application'} <Send size={16}/></button>
  <FormStatus state={state} error={error} sent="Application sent. Our team will review it and reply by email."/>
 </form>;
}

export default function Roles() {
 const [vacancies, setVacancies] = useState<Vacancy[]>([]);
 const [status, setStatus] = useState<'loading'|'ready'|'error'>('loading');
 const [job, setJob] = useState<Vacancy | null>(null);
 const dialog = useRef<HTMLDialogElement>(null);

 useEffect(() => {
  const controller = new AbortController();
  listVacancies(controller.signal)
   .then(list => { setVacancies(list); setStatus('ready'); })
   .catch(() => { if (!controller.signal.aborted) setStatus('error'); });
  return () => controller.abort();
 }, []);

 function open(j: Vacancy) { setJob(j); dialog.current?.showModal(); document.body.style.overflow='hidden'; }
 function close() { dialog.current?.close(); document.body.style.overflow=''; }

 const title = status !== 'ready' ? 'Open roles.' : vacancies.length === 1 ? '1 position open.' : `${vacancies.length} positions open.`;
 return <>
  <SectionHeading eyebrow="OPEN ROLES" title={title}/>
  {status === 'loading' && <p className="page-note" role="status">Loading open roles…</p>}
  {status === 'error' && <p className="page-note" role="alert">We couldn’t load open roles right now. Please try again later.</p>}
  {status === 'ready' && vacancies.length === 0 && <p className="page-note">There are no open roles right now.</p>}
  {vacancies.length > 0 && <div className="role-list">{vacancies.map(j=><article key={j.id} className="role">
   <div><div className="role-head"><h3>{j.title}</h3>{j.department&&<span className="role-team">{j.department}</span>}</div>
    <p className="role-meta">
     {j.branch_name&&<span><MapPin size={13}/> {j.branch_name}</span>}
     {j.employment_type&&<span><Briefcase size={13}/> {formatEmploymentType(j.employment_type)}</span>}
     {formatClosingDate(j.closing_date)&&<span><CalendarClock size={13}/> {formatClosingDate(j.closing_date)}</span>}
    </p>
    {j.description&&<p>{j.description}</p>}</div>
   <button className="button" onClick={()=>open(j)}>Apply now</button>
  </article>)}</div>}
  <dialog ref={dialog} aria-labelledby="apply-title" className="demo-dialog" onClose={()=>{document.body.style.overflow=''}} onClick={e=>{if(e.target===dialog.current)close()}}>
   <button className="dialog-close" onClick={close} aria-label="Close application"><X/></button>
   <h2 id="apply-title">{job?.title}</h2><p>{job?[job.department,job.branch_name].filter(Boolean).join(' · '):''}</p>
   {job&&<ApplyForm key={job.id} job={job}/>}
  </dialog>
 </>;
}
