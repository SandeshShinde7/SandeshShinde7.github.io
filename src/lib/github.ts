import raw from '../data/github.json'

export type Repo = {
  name: string
  url: string
  description: string
  language: string
  stars: number
  pushedAt: string
  homepage: string
}
export type Commit = { repo: string; sha: string; url: string; message: string; date: string; login?: string }
export type Account = {
  login: string
  url: string
  avatar: string
  publicRepos: number
  since: string
  calendar: { total: number; days: [string, number][] } | null
  repos: Repo[]
  commits: Commit[]
}

export const github = raw as unknown as { generatedAt: string | null; accounts: Account[] }

/** Sum several calendars day-by-day. */
export function mergeCalendars(accounts: Account[]) {
  const map = new Map<string, number>()
  for (const a of accounts) for (const [d, c] of a.calendar?.days ?? []) map.set(d, (map.get(d) ?? 0) + c)
  const days = [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  return { total: days.reduce((s, [, c]) => s + c, 0), days }
}

export function allCommits(): Commit[] {
  return github.accounts
    .flatMap((a) => a.commits.map((c) => ({ ...c, login: a.login })))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function allRepos() {
  return github.accounts
    .flatMap((a) => a.repos.map((r) => ({ ...r, login: a.login })))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
}

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
export function timeAgo(iso: string) {
  const secs = (new Date(iso).getTime() - Date.now()) / 1000
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]
  for (const [unit, s] of units) if (Math.abs(secs) >= s) return rtf.format(Math.round(secs / s), unit)
  return 'just now'
}

export const languageColor: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  PHP: '#4F5D95',
  HTML: '#e34c26',
  CSS: '#663399',
}
