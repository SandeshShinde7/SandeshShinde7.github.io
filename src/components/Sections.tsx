import { education, experience, featuredProjects, focusAreas, moreProjects, profile, skills, type Project } from '../data/profile'
import { ButtonLink, Chip, Icon, Reveal, Section } from './ui'

const accent: Record<Project['accent'], { glow: string; text: string; bg: string; ring: string }> = {
  violet: { glow: 'rgb(139 92 246 / 0.45)', text: 'text-violet-300', bg: 'from-violet-500/20', ring: 'bg-violet-400' },
  cyan: { glow: 'rgb(34 211 238 / 0.4)', text: 'text-cyan-300', bg: 'from-cyan-500/20', ring: 'bg-cyan-400' },
  emerald: { glow: 'rgb(52 211 153 / 0.4)', text: 'text-emerald-300', bg: 'from-emerald-500/20', ring: 'bg-emerald-400' },
  amber: { glow: 'rgb(251 191 36 / 0.35)', text: 'text-amber-300', bg: 'from-amber-500/20', ring: 'bg-amber-400' },
}
const focusTint = ['text-violet-300', 'text-cyan-300', 'text-emerald-300', 'text-amber-300']

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title={<>Shipping AI from idea to production.</>}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-ink-300">
          {profile.about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="card h-full p-6">
                <div className={`mb-4 inline-flex rounded-xl border border-white/8 bg-white/[0.04] p-2.5 ${focusTint[i % 4]}`}>
                  <Icon name={f.icon} className="size-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="02 · Toolkit" title="What I build with" intro="The tools I reach for most, from model calls to Kubernetes.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 70}>
            <div className="card h-full p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-400">{s.group}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-lg border border-white/8 bg-ink-800/80 px-3 py-1.5 text-sm text-ink-100 transition hover:border-cyan-300/30 hover:text-white"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Experience() {
  if (experience.length === 0 && education.length === 0) return null
  return (
    <Section id="experience" eyebrow="03 · Experience" title="Where I'm working">
      <ol className="relative space-y-6 border-l border-white/8 pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.role + e.org} delay={i * 80}>
            <li className="relative">
              <span className="absolute top-2 -left-[39px] size-3.5 rounded-full border-2 border-ink-950 bg-gradient-to-br from-violet-400 to-cyan-300 ring-4 ring-cyan-300/10" />
              <div className="card p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-white">{e.role}</h3>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1 font-mono text-xs text-emerald-200">
                    {e.period}
                  </span>
                </div>
                {e.org && <p className="mt-1 text-ink-300">{e.org}</p>}
                <ul className="mt-5 space-y-3">
                  {e.points.map((p) => (
                    <li key={p.slice(0, 24)} className="flex gap-3 text-[15px] leading-relaxed text-ink-200">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan-300/70" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {e.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </li>
          </Reveal>
        ))}
        {education.map((ed) => (
          <Reveal key={ed.degree}>
            <li className="relative">
              <span className="absolute top-2 -left-[39px] size-3.5 rounded-full border-2 border-ink-950 bg-ink-600" />
              <div className="card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">{ed.degree}</h3>
                  <span className="font-mono text-xs text-ink-400">{ed.period}</span>
                </div>
                <p className="mt-1 text-ink-300">{ed.school}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="04 · Projects"
      title="Selected builds"
      intro="Things I've designed and built end to end. Each one links to its source."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {featuredProjects.map((p, i) => {
          const a = accent[p.accent]
          return (
            <Reveal key={p.name} delay={(i % 2) * 90}>
              <article
                className="card card-glow group flex h-full flex-col overflow-hidden"
                style={{ ['--glow' as string]: a.glow }}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${a.bg} via-transparent to-transparent`} />
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${a.bg} to-transparent opacity-40`} />
                <div className="relative flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white">{p.name}</h3>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-full border border-white/10 p-2 text-ink-300 transition hover:border-white/25 hover:text-white"
                      aria-label={`${p.name} source on GitHub`}
                    >
                      <Icon name="github" className="size-4" />
                    </a>
                  </div>
                  <p className="mt-3 leading-relaxed text-ink-300">{p.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink-200">
                        <span className={`mt-2 size-1.5 shrink-0 rounded-full ${a.ring}`} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
                    {p.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className={`ml-auto inline-flex items-center gap-1 text-sm ${a.text}`}>
                        Live demo <Icon name="external" className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      {moreProjects.length > 0 && (
        <>
          <Reveal className="mt-16 mb-6 flex items-center gap-4">
            <h3 className="font-display text-lg font-semibold text-white">More on GitHub</h3>
            <span className="h-px flex-1 bg-white/8" />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {moreProjects.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 60}>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="card group flex h-full flex-col p-5 hover:bg-ink-800/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white">{p.name}</span>
                    <Icon name="external" className="size-3.5 text-ink-400 transition group-hover:text-cyan-300" />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{p.summary}</p>
                  <p className="mt-4 font-mono text-[11px] text-ink-400">{p.stack.join(' · ')}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </Section>
  )
}

export function Contact() {
  const { links } = profile
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <Reveal>
        <div className="card relative overflow-hidden p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(139_92_246/0.22),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgb(34_211_238/0.16),transparent_55%)]" />
          <p className="relative mb-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/80">07 · Contact</p>
          <h2 className="relative font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Let's build something <span className="text-gradient">useful</span>.
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-ink-300">
            Have an AI product, an automation idea or a gnarly full-stack problem? I'd love to hear about it.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            {links.email && (
              <ButtonLink href={`mailto:${links.email}`}>
                <Icon name="mail" /> {links.email}
              </ButtonLink>
            )}
            {links.linkedin && (
              <ButtonLink href={links.linkedin} variant={links.email ? 'ghost' : 'primary'}>
                <Icon name="linkedin" /> LinkedIn
              </ButtonLink>
            )}
            <ButtonLink href={links.github} variant={links.email || links.linkedin ? 'ghost' : 'primary'}>
              <Icon name="github" /> SandeshShinde7
            </ButtonLink>
            <ButtonLink href={links.githubWork} variant="ghost">
              <Icon name="github" /> Sandeshshinde77
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function Footer() {
  const b = __BUILD__
  const sha = b.sha.slice(0, 7)
  return (
    <footer className="border-t border-white/6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-ink-400 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript & Tailwind.
        </p>
        <p className="font-mono text-xs">
          deployed{' '}
          {b.repoUrl && sha ? (
            <a href={`${b.repoUrl}/commit/${b.sha}`} target="_blank" rel="noreferrer" className="text-ink-300 hover:text-cyan-300">
              {sha}
            </a>
          ) : (
            <span className="text-ink-300">{sha || 'local build'}</span>
          )}{' '}
          · {new Date(b.time).toISOString().slice(0, 10)}
        </p>
      </div>
    </footer>
  )
}
