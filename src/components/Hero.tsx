import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { allCommits, timeAgo } from '../lib/github'
import { ButtonLink, Icon } from './ui'

const nav = [
  ['About', '#about'],
  ['Work', '#experience'],
  ['Projects', '#projects'],
  ['Commits', '#commits'],
  ['Pipeline', '#pipeline'],
  ['Contact', '#contact'],
] as const

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/6 bg-ink-950/75 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 font-display font-semibold text-white">
          <img src="/favicon.svg" alt="" className="size-8" />
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="rounded-full px-3.5 py-2 text-sm text-ink-300 transition hover:bg-white/5 hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full p-2 text-ink-300 transition hover:bg-white/5 hover:text-white"
            aria-label="GitHub profile"
          >
            <Icon name="github" className="size-5" />
          </a>
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-2 text-ink-300 transition hover:bg-white/5 hover:text-white"
              aria-label="LinkedIn profile"
            >
              <Icon name="linkedin" className="size-5" />
            </a>
          )}
          <button
            type="button"
            className="rounded-full p-2 text-ink-200 md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-white/6 px-5 pb-4 pt-2 md:hidden">
          {nav.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-ink-200 hover:bg-white/5">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export function Hero() {
  const commits = allCommits().slice(0, 5)
  const sha = __BUILD__.sha.slice(0, 7)

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* backdrop */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-float absolute -top-32 left-[8%] size-[28rem] rounded-full bg-violet-600/25 blur-[110px]" />
        <div className="animate-float absolute top-10 right-[5%] size-[24rem] rounded-full bg-cyan-500/20 blur-[110px] [animation-delay:-3s]" />
        <div className="animate-float absolute top-72 left-[40%] size-[20rem] rounded-full bg-emerald-500/15 blur-[110px] [animation-delay:-6s]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 text-xs font-medium text-emerald-200">
            <span className="animate-pulse-dot size-2 rounded-full bg-emerald-400" />
            {profile.availability}
          </p>
          <h1 className="font-display text-5xl leading-[1.02] font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name.split(' ')[0]}
            <br />
            <span className="text-gradient">{profile.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="mt-5 font-mono text-sm text-cyan-200/90 sm:text-base">
            {'// '}
            {profile.role}
            {profile.location && <span className="text-ink-400"> · {profile.location}</span>}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">{profile.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              View projects <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={profile.links.github} variant="ghost">
              <Icon name="github" /> GitHub
            </ButtonLink>
            {profile.links.linkedin && (
              <ButtonLink href={profile.links.linkedin} variant="ghost">
                <Icon name="linkedin" /> LinkedIn
              </ButtonLink>
            )}
            {profile.links.resume && (
              <ButtonLink href={profile.links.resume} variant="ghost">
                <Icon name="file" /> Résumé
              </ButtonLink>
            )}
          </div>
        </div>

        {/* terminal */}
        <div className="card overflow-hidden shadow-[0_30px_80px_-30px_rgb(34_211_238/0.35)]">
          <div className="flex items-center gap-2 border-b border-white/6 px-4 py-3">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-ink-400">~/sandesh — git log</span>
          </div>
          <div className="space-y-1.5 p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
            <p className="text-ink-300">
              <span className="text-emerald-400">❯</span> git log --oneline --all-repos
            </p>
            {commits.length === 0 && <p className="text-ink-400">No public commits yet — they appear here on the next deploy.</p>}
            {commits.map((c) => (
              <a
                key={c.url}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="group flex gap-3 rounded px-1 -mx-1 hover:bg-white/[0.04]"
              >
                <span className="shrink-0 text-amber-300">{c.sha}</span>
                <span className="min-w-0 flex-1 truncate text-ink-200 group-hover:text-white">
                  <span className="text-violet-300">{c.repo}</span> {c.message}
                </span>
                <span className="hidden shrink-0 text-ink-400 sm:inline">{timeAgo(c.date)}</span>
              </a>
            ))}
            <p className="pt-3 text-ink-300">
              <span className="text-emerald-400">❯</span> deploy --status
            </p>
            <p className="text-emerald-300">
              ✓ live · built from <span className="text-amber-300">{sha || 'local'}</span> · {timeAgo(__BUILD__.time)}
              <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-cyan-300/80" />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
