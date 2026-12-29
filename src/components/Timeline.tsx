import Link from 'next/link';
import type { ProjectMetadata } from '@/lib/projects';
import type { ResumeExperience } from '@/lib/resume';
import SectionFloater from '@/components/SectionFloater';

interface TimelineProps {
  experience: ResumeExperience[];
  projects: ProjectMetadata[];
}

export default function Timeline({ experience, projects: projectList }: TimelineProps) {
  const projects = new Map(projectList.map((project) => [project.slug, project]));

  return <section id="experience" className="iqbal-card relative mt-6 scroll-mt-24 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70 sm:p-7"><SectionFloater variant="network" label="Work experience" side="right" /><div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="iqbal-heading mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Experience across platforms and analytics.</h2></div></div><div className="experience-timeline relative ml-2 pl-7 sm:ml-4 sm:pl-10">{experience.map((item) => <article key={`${item.title}-${item.period}`} className="experience-timeline-item relative pb-9 last:pb-1"><span className="experience-timeline-dot absolute top-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-500 dark:border-slate-900" aria-hidden="true" /><div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between"><div><h3 className="iqbal-heading text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3><p className="font-semibold text-blue-600 dark:text-blue-400">{item.company}</p></div><span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{item.period}</span></div><p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p><div className="mt-4 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tag}</span>)}</div>{item.projectSlugs.length > 0 && <div className="mt-5 grid gap-3 sm:grid-cols-2">{item.projectSlugs.map((slug) => { const project = projects.get(slug); if (!project) return null; return <Link key={slug} href={`/iqbal-lukman/projects/${slug}`} className="iqbal-card group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-blue-700"><span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">{project.category}</span><h4 className="mt-2 font-bold text-slate-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">{project.title}</h4><p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{project.summary}</p><span className="mt-3 inline-flex text-xs font-bold text-blue-600 dark:text-blue-400">Read case study</span></Link>; })}</div>}</article>)}</div></section>;
}



