import Link from 'next/link';
import type { ReactNode } from 'react';
import { getAllProjects } from '@/lib/projects';
import { getResumeData } from '@/lib/resume';
import ProjectGrid from '@/components/ProjectGrid';
import TechStackMatrix from '@/components/TechStackMatrix';
import Timeline from '@/components/Timeline';
import SectionRail from '@/components/SectionRail';
import SectionFloater from '@/components/SectionFloater';

export const metadata = {
  title: 'Iqbal Lukman',
  description: 'Data engineering projects, case studies, and analytics work by Iqbal Lukman.',
};

export default function IqbalLukmanPage() {
  const projects = getAllProjects();
  const resume = getResumeData();

  return (
    <main className="iqbal-page mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
      <SectionRail sections={[{ id: 'overview', label: 'Overview' }, { id: 'tech-stack', label: 'Tech stack' }, { id: 'experience', label: 'Experience' }, { id: 'projects', label: 'Selected projects' }, { id: 'contact', label: 'Education & contact' }]} accent="var(--iqbal-primary)" />
      <section id="overview" className="scroll-mt-24">

        <div className="iqbal-hero relative grid min-h-[34rem] overflow-hidden rounded-3xl border border-blue-400/30 bg-[#0D0D0D] p-7 shadow-xl shadow-blue-950/10 sm:min-h-[32rem] sm:p-10 lg:grid-cols-[3fr_2fr] lg:gap-8">
          <div className="iqbal-hero-scene" aria-hidden="true">
            <div className="iqbal-matrix-rain">{['01DATAFLOW', '10101011', 'SQL_PIPE', '11001001', 'CLOUD_AI', '01001101', 'ETL_2026', '10110101', 'DATA_LAKE', '01101010', 'PYTHON_AI', '11010011', 'STREAM_DB', '00101110', 'KAFKA_IO', '10100101', 'MODEL_RUN', '01010110'].map((stream) => <div key={stream} className="iqbal-matrix-column">{stream.split('').map((character, index) => <span key={`${stream}-${index}`}>{character}</span>)}</div>)}</div>
          </div>
          <div className="relative z-10 lg:col-start-1 lg:row-start-1">

            <p className="mt-4 text-lg font-bold text-emerald-300 sm:text-xl">{resume.headline}</p>
            <h1 className="mt-2 max-w-2xl text-5xl font-semibold tracking-tight sm:text-7xl">Data platforms built for decisions.</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">{resume.summary}</p>
            <div className="mt-5 flex max-w-2xl flex-wrap gap-x-4 gap-y-2 text-sm text-slate-300">
              {resume.contact.phone && <a href={`tel:${resume.contact.phone.replace(/\s/g, '')}`} className="transition hover:text-white">{resume.contact.phone}</a>}
              {resume.contact.email && <a href={`mailto:${resume.contact.email}`} className="transition hover:text-white">{resume.contact.email}</a>}
              {resume.contact.linkedin && <a href={resume.contact.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-white">LinkedIn ↗</a>}
            </div>
            <div className="relative z-10 mt-8 flex flex-wrap gap-3"><Link href="#projects" className="rounded-full bg-blue-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-400">View selected work</Link><Link href="#experience" className="button-outline-primary rounded-full px-5 py-3 text-sm font-bold transition">See experience</Link><Link href="/iqbal-lukman/resume" className="rounded-full border border-emerald-400/60 bg-emerald-400/10 px-5 py-3 text-sm font-bold text-emerald-200 transition hover:border-emerald-300 hover:bg-emerald-400/20">Open resume</Link></div>
          </div>
          <aside className="relative z-10 grid content-center gap-5 sm:grid-cols-2 lg:col-start-2 lg:row-start-1 lg:grid-cols-1">
            <div className="iqbal-card iqbal-focus-card iqbal-focus-card-one rounded-3xl border border-blue-400/40 bg-blue-500/10 p-6"><h2 className="text-lg font-semibold text-white">At a glance</h2><div className="mt-6 grid grid-cols-2 gap-3"><Metric value="6+" label="Years building data systems" /><Metric value="3" label="Problem domains" /><Metric value="2" label="Cloud platforms" /><Metric value={String(projects.length)} label="Documented projects" /></div></div>
            <div className="iqbal-card iqbal-focus-card iqbal-focus-card-two rounded-3xl border border-emerald-400/40 bg-emerald-400/10 p-6"><h2 className="text-lg font-semibold text-white">Current focus</h2><ul className="mt-5 space-y-4 text-sm font-semibold text-white"><li className="flex gap-3">Data platforms and infrastructure</li><li className="flex gap-3">Analytics-ready datamarts</li><li className="flex gap-3">Practical automation for operations</li></ul></div>
          </aside>
        </div>

      </section>

      <TechStackMatrix groups={resume.skillGroups} />
      <Timeline experience={resume.experience} projects={projects} />

      <section id="projects" className="relative mt-6 scroll-mt-24">
        <SectionFloater variant="cube" label="Featured projects" side="left" /><div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="iqbal-heading mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Documented projects with the decisions included.</h2></div><p className="max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">Architecture, constraints, and outcomes from the work.</p></div>
        <ProjectGrid projects={projects} />
      </section>

      <section id="contact" className="mt-6 grid gap-5 scroll-mt-24 lg:grid-cols-[0.8fr_1.2fr]"><div className="iqbal-card relative rounded-3xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900/70"><SectionFloater variant="beacon" label="Education" side="right" /><div><h2 className="iqbal-heading mt-3 text-2xl font-semibold text-slate-950 dark:text-white">Training behind the work.</h2></div><div className="mt-7 space-y-5 text-sm">{resume.education.map((item) => <InfoRow key={item.title} icon={item.icon} title={item.title} detail={item.title.startsWith('Pemberi Materi') ? <a href="https://www.liputan6.com/citizen6/read/2655681/president-university-kenalkan-industri-digital-pada-siswa-sma" target="_blank" rel="noreferrer" className="text-blue-600 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-500 dark:text-blue-400 dark:decoration-blue-700 dark:hover:text-blue-300">View publication ↗</a> : item.detail} />)}</div>{resume.certifications.length > 0 && <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800"><p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">Certifications</p><div className="mt-4 space-y-4">{resume.certifications.map((item) => <div key={item.credentialId} className="flex gap-3"><div><p className="font-bold text-slate-900 dark:text-white">{item.title}</p><p className="mt-1 text-slate-500 dark:text-slate-400">{item.issuer}</p><p className="mt-1 leading-5 text-slate-500 dark:text-slate-400">Issued {item.issued} · Expires {item.expires}</p><p className="mt-1 text-slate-500 dark:text-slate-400">Credential ID {item.credentialId}</p></div></div>)}</div></div>}</div><div className="iqbal-card iqbal-dark-surface rounded-3xl border border-slate-800 bg-slate-950 p-7 text-white sm:p-9"><h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight sm:text-5xl">Need a data system that holds up?</h2><p className="mt-5 max-w-xl leading-7 text-slate-300">Start with a case study to see how I approach data platforms, analytics, and operational problems.</p><Link href="#projects" className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-100">Read a case study</Link></div></section>
    </main>
  );
}

function Metric({ value, label }: { value: string; label: string }) { return <div className="rounded-2xl border border-blue-200/80 bg-white/70 p-4 dark:border-blue-900/50 dark:bg-slate-900/40"><p className="text-2xl font-semibold text-slate-950 dark:text-white">{value}</p><p className="mt-1 text-xs font-medium leading-4 text-slate-500 dark:text-slate-400">{label}</p></div>; }
function InfoRow({ icon, title, detail }: { icon: string; title: string; detail: ReactNode }) { return <div className="flex gap-3"><span className="text-xl" aria-hidden="true">{icon}</span><div><p className="font-bold text-slate-900 dark:text-white">{title}</p><p className="mt-1 leading-5 text-slate-500 dark:text-slate-400">{detail}</p></div></div>; }



