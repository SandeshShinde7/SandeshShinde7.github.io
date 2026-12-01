import { useMemo, useState } from 'react'
import { allCommits, allRepos, github, languageColor, mergeCalendars, timeAgo } from '../lib/github'
import { Icon, Reveal, Section } from './ui'

const LEVELS = ['bg-white/[0.05]', 'bg-emerald-900/90', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-300']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function Heatmap({ days }: { days: [string, number][] }) {
  const { weeks, monthLabels } = useMemo(() => {
    const max = Math.max(1, ...days.map(([, c]) => c))
    const level = (c: number) => (c === 0 ? 0 : Math.min(4, Math.ceil((c / max) * 4)))
    const cells = days.map(([d, c]) => ({ d, c, l: level(c) }))
    // Pad the first week so rows line up with weekdays (Sun → Sat).
    const lead = days.length ? new Date(days[0][0] + 'T00:00:00Z').getUTCDay() : 0
    const padded: ({ d: string; c: number; l: number } | null)[] = [...Array(lead).fill(null), ...cells]
    const weeks: (typeof padded)[] = []
    for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7))
    let lastLabel = -99
    const monthLabels = weeks.map((w, i) => {
      const first = w.find(Boolean)
      if (!first) return ''
      const m = Number(first.d.slice(5, 7)) - 1
      const prev = weeks[i - 1]?.find(Boolean)
      const isNew = !prev || Number(prev.d.slice(5, 7)) - 1 !== m
      // Skip a partial leading month so labels never collide.
      if (!isNew || i - lastLabel < 3 || (i === 0 && Number(first.d.slice(8, 10)) > 14)) return ''
      lastLabel = i
      return MONTHS[m]
    })
    return { weeks, monthLabels }
  }, [days])

  return (
    <div className="no-scrollbar overflow-x-auto">
      <div className="flex min-w-[640px] gap-2">
        <div className="flex w-7 shrink-0 flex-col pt-[18px] font-mono text-[10px] leading-none text-ink-400">
          <div className="grid flex-1 grid-rows-7 gap-[3px]">
            {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => (
              <span key={i} className="flex items-center">{d}</span>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="grid gap-[3px] font-mono text-[10px] leading-none text-ink-400" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
            {monthLabels.map((m, i) => (
              <span key={i} className="h-[15px] overflow-visible whitespace-nowrap">{m}</span>
            ))}
          </div>
          <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
            {weeks.map((w, i) => (
              <div key={i} className="grid grid-rows-7 gap-[3px]">
                {Array.from({ length: 7 }, (_, j) => {
                  const cell = w[j]
                  if (!cell) return <span key={j} className="aspect-square" />
                  return (
                    <span
                      key={j}
                      title={`${cell.c} contribution${cell.c === 1 ? '' : 's'} on ${cell.d}`}
                      className={`aspect-square rounded-[3px] ${LEVELS[cell.l]} ${cell.c ? 'ring-1 ring-emerald-300/10' : ''}`}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Commits() {
  const accounts = github.accounts
  const withCal = accounts.filter((a) => a.calendar)
  const [tab, setTab] = useState<string>('all')
  const cal = useMemo(
    () => mergeCalendars(tab === 'all' ? withCal : withCal.filter((a) => a.login === tab)),
    [tab, withCal],
  )
  const commits = allCommits().slice(0, 8)
  const repos = allRepos().slice(0, 6)
  const totalAll = mergeCalendars(withCal).total
  const publicRepos = accounts.reduce((s, a) => s + a.publicRepos, 0)
  const languages = new Set(allRepos().map((r) => r.language).filter(Boolean)).size
  const activeDays = mergeCalendars(withCal).days.filter(([, c]) => c > 0).length

  const stats = [
    { label: 'Contributions · last 12 months', value: totalAll },
    { label: 'Active days', value: activeDays },
    { label: 'Public repositories', value: publicRepos },
    { label: 'Languages shipped', value: languages },
  ]

  return (
    <Section
      id="commits"
      eyebrow="05 · Where I commit"
      title={
        <>
          Live from <span className="text-gradient">GitHub</span>
        </>
      }
      intro={
        <>
          Pulled from the GitHub API on every deploy and refreshed daily. Most of my day-job work lives in private repositories, so it
          isn't counted here.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 70}>
            <div className="card p-5 sm:p-6">
              <p className="font-display text-3xl font-semibold text-white sm:text-4xl">{s.value.toLocaleString()}</p>
              <p className="mt-1 text-xs text-ink-400 sm:text-sm">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {withCal.length > 0 && (
        <Reveal className="mt-5">
          <div className="card p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-300">
                <span className="font-semibold text-white">{cal.total}</span> contributions in the last year
              </p>
              <div className="flex flex-wrap rounded-2xl border border-white/8 bg-ink-900 p-1 text-xs sm:rounded-full" role="tablist" aria-label="Account">
                {[{ login: 'all' }, ...withCal].map((a) => (
                  <button
                    key={a.login}
                    type="button"
                    role="tab"
                    aria-selected={tab === a.login}
                    onClick={() => setTab(a.login)}
                    className={`rounded-full px-3 py-1.5 font-medium transition ${
                      tab === a.login ? 'bg-white text-ink-950' : 'text-ink-300 hover:text-white'
                    }`}
                  >
                    {a.login === 'all' ? 'All accounts' : `@${a.login}`}
                  </button>
                ))}
              </div>
            </div>
            <Heatmap days={cal.days} />
            <div className="mt-4 flex items-center justify-end gap-1.5 font-mono text-[10px] text-ink-400">
              Less
              {LEVELS.map((l) => (
                <span key={l} className={`size-[11px] rounded-[3px] ${l}`} />
              ))}
              More
            </div>
          </div>
        </Reveal>
      )}

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="min-w-0">
          <div className="card h-full p-5 sm:p-7">
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-white">
              <Icon name="commit" className="size-5 text-emerald-300" /> Recent commits
            </h3>
            {commits.length === 0 ? (
              <p className="text-sm text-ink-400">No public commits yet.</p>
            ) : (
              <ol className="relative space-y-1 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-white/8">
                {commits.map((c) => (
                  <li key={c.url}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative flex gap-4 rounded-xl py-2.5 pr-2 pl-0 transition hover:bg-white/[0.03]"
                    >
                      <span className="relative z-10 mt-1.5 size-[15px] shrink-0 rounded-full border-2 border-emerald-400/70 bg-ink-900" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15px] text-ink-100 group-hover:text-white">{c.message}</span>
                        <span className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-ink-400">
                          <span className="text-violet-300">{c.repo}</span>
                          <span className="text-amber-300/90">{c.sha}</span>
                          <span>{timeAgo(c.date)}</span>
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </Reveal>

        <Reveal delay={90} className="min-w-0">
          <div className="card h-full p-5 sm:p-7">
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-white">
              <Icon name="repo" className="size-5 text-cyan-300" /> Recently active repos
            </h3>
            <ul className="space-y-2">
              {repos.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-transparent p-3 transition hover:border-white/8 hover:bg-white/[0.03]"
                  >
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ background: languageColor[r.language] ?? '#6b7491' }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-ink-100 group-hover:text-white">{r.name}</span>
                      <span className="font-mono text-[11px] text-ink-400">
                        {r.language || 'Mixed'} · pushed {timeAgo(r.pushedAt)}
                      </span>
                    </span>
                    {r.stars > 0 && (
                      <span className="flex items-center gap-1 text-xs text-ink-300">
                        <Icon name="star" className="size-3.5" /> {r.stars}
                      </span>
                    )}
                    <Icon name="external" className="size-3.5 text-ink-400 opacity-0 transition group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
      {github.generatedAt && (
        <p className="mt-4 text-right font-mono text-[11px] text-ink-400">GitHub data fetched {timeAgo(github.generatedAt)}</p>
      )}
    </Section>
  )
}

const steps = [
  { title: 'git push', body: 'A commit lands on main', icon: 'commit' },
  { title: 'GitHub Actions', body: 'Workflow starts on push + daily', icon: 'spark' },
  { title: 'Fetch activity', body: 'Pulls fresh commits & contributions', icon: 'github' },
  { title: 'Typecheck & build', body: 'tsc + Vite production bundle', icon: 'check' },
  { title: 'Deploy', body: 'Published to GitHub Pages', icon: 'cloud' },
] as const

export function Pipeline() {
  const b = __BUILD__
  const sha = b.sha.slice(0, 7)
  return (
    <Section
      id="pipeline"
      eyebrow="06 · CI/CD"
      title="This site ships itself"
      intro="Every commit to this repository runs through a GitHub Actions pipeline and goes live in about a minute. No manual deploys."
    >
      <Reveal>
        <div className="card p-6 sm:p-8">
          <ol className="grid gap-4 sm:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                {i < steps.length - 1 && (
                  <span
                    className="absolute top-6 left-[calc(50%+28px)] hidden h-px w-[calc(100%-56px)] bg-gradient-to-r from-emerald-400/60 to-cyan-400/20 sm:block"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center gap-4 sm:flex-col sm:text-center">
                  <span className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300">
                    <Icon name={s.icon} className="size-5" />
                    <span className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-bold text-ink-950">
                      ✓
                    </span>
                  </span>
                  <span>
                    <span className="block font-mono text-sm font-medium text-white sm:mt-3">{s.title}</span>
                    <span className="block text-xs leading-relaxed text-ink-400">{s.body}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/6 pt-6 font-mono text-xs text-ink-300">
            <span>
              <span className="text-ink-400">commit </span>
              {b.repoUrl && sha ? (
                <a className="text-amber-300 hover:underline" href={`${b.repoUrl}/commit/${b.sha}`} target="_blank" rel="noreferrer">
                  {sha}
                </a>
              ) : (
                <span className="text-amber-300">{sha || 'local'}</span>
              )}
            </span>
            <span>
              <span className="text-ink-400">built </span>
              {new Date(b.time).toUTCString().replace(' GMT', ' UTC')}
            </span>
            <span>
              <span className="text-ink-400">trigger </span>
              {b.trigger}
            </span>
            {b.runUrl && (
              <a href={b.runUrl} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 text-cyan-300 hover:underline">
                View this run <Icon name="external" className="size-3" />
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
