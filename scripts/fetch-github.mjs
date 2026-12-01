// Pulls public GitHub activity for the accounts in src/data/accounts.json and
// writes src/data/github.json. Runs before every build (CI and local), so the
// site always shows where the latest commits landed.
//
// Token: GH_STATS_TOKEN or GITHUB_TOKEN (CI provides GITHUB_TOKEN). Without a
// token the contribution calendar is skipped and REST calls run unauthenticated.
// If GitHub is unreachable, the previous github.json is kept as-is.

import { readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'

const OUT = new URL('../src/data/github.json', import.meta.url)
const { accounts, hideRepos = [] } = JSON.parse(
  await readFile(new URL('../src/data/accounts.json', import.meta.url), 'utf8'),
)
const token = process.env.GH_STATS_TOKEN || process.env.GITHUB_TOKEN || ''
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
}

async function rest(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers })
  if (!res.ok) throw new Error(`${path} → ${res.status}`)
  return res.json()
}

async function calendar(login) {
  if (!token) return null
  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount } }
        }
      }
    }
  }`
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login } }),
  })
  const json = await res.json()
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar
  if (!cal) {
    console.warn(`  calendar unavailable for ${login}:`, json?.errors?.[0]?.message ?? res.status)
    return null
  }
  return {
    total: cal.totalContributions,
    days: cal.weeks.flatMap((w) => w.contributionDays.map((d) => [d.date, d.contributionCount])),
  }
}

async function account(login) {
  console.log(`• ${login}`)
  const [user, repos, cal] = await Promise.all([
    rest(`/users/${login}`),
    rest(`/users/${login}/repos?per_page=100&sort=pushed`),
    calendar(login),
  ])
  const own = repos
    .filter((r) => !r.fork && !r.archived && !hideRepos.includes(r.name))
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description ?? '',
      language: r.language ?? '',
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      homepage: r.homepage || '',
    }))

  // Latest commits from the most recently pushed repos.
  const commits = []
  for (const r of own.slice(0, 6)) {
    try {
      const list = await rest(`/repos/${login}/${r.name}/commits?per_page=4`)
      for (const c of list) {
        // Keep housekeeping about credentials out of a public feed.
        if (/secret|\.env\b|password|api.?key|token|credential/i.test(c.commit.message)) continue
        commits.push({
          repo: r.name,
          sha: c.sha.slice(0, 7),
          url: c.html_url,
          message: c.commit.message.split('\n')[0].slice(0, 140),
          date: c.commit.author?.date ?? c.commit.committer?.date,
        })
      }
    } catch (e) {
      console.warn(`  commits skipped for ${r.name}: ${e.message}`)
    }
  }

  return {
    login: user.login,
    url: user.html_url,
    avatar: user.avatar_url,
    publicRepos: user.public_repos,
    since: user.created_at,
    calendar: cal,
    repos: own,
    commits,
  }
}

const previous = existsSync(OUT) ? JSON.parse(await readFile(OUT, 'utf8')) : { accounts: [] }

try {
  const data = { generatedAt: new Date().toISOString(), accounts: [] }
  for (const a of accounts) {
    const fresh = await account(a)
    // No token (e.g. a local build) → keep the last known calendar instead of dropping it.
    fresh.calendar ??= previous.accounts?.find((p) => p.login === fresh.login)?.calendar ?? null
    data.accounts.push(fresh)
  }
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n')
  console.log(`✓ wrote src/data/github.json (token: ${token ? 'yes' : 'no'})`)
} catch (e) {
  if (existsSync(OUT)) {
    console.warn(`! GitHub fetch failed (${e.message}); keeping the existing github.json`)
  } else {
    await writeFile(OUT, JSON.stringify({ generatedAt: null, accounts: [] }, null, 2) + '\n')
    console.warn(`! GitHub fetch failed (${e.message}); wrote an empty github.json`)
  }
}
