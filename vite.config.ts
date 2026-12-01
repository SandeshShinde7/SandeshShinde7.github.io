import { execSync } from 'node:child_process'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Build metadata shown in the "Shipped by CI/CD" section and the footer.
function gitSha() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return ''
  }
}

const repo = process.env.GITHUB_REPOSITORY ?? ''
const server = process.env.GITHUB_SERVER_URL ?? 'https://github.com'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __BUILD__: JSON.stringify({
      sha: gitSha(),
      time: new Date().toISOString(),
      repoUrl: repo ? `${server}/${repo}` : '',
      runUrl: repo && process.env.GITHUB_RUN_ID ? `${server}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : '',
      trigger: process.env.GITHUB_EVENT_NAME ?? 'local',
    }),
  },
})
