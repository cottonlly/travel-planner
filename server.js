// Development-only API proxy server. Runs alongside `vite` via `npm run dev`.
// Reads ANTHROPIC_API_KEY from .env.local and forwards /api/suggest to Anthropic.
import express from 'express'
import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

// Minimal dotenv: parse .env.local manually so we have zero extra deps at runtime.
const __dir = dirname(fileURLToPath(import.meta.url))
try {
  const raw = readFileSync(resolve(__dir, '.env.local'), 'utf8')
  for (const line of raw.split('\n')) {
    const m = line.match(/^\s*([^#=\s][^=]*?)\s*=\s*(.*)$/)
    if (m) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
  }
} catch { /* .env.local is optional */ }

import handler from './api/suggest.js'

const app = express()
app.use(express.json())
app.post('/api/suggest', (req, res) => handler(req, res))

const PORT = 3001
app.listen(PORT, () => {
  console.log(`[api] dev proxy → http://localhost:${PORT}`)
})
