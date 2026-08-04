import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { z } from 'zod'
import fs from 'node:fs'
import path from 'node:path'
import {
  createMessage,
  dbInfo,
  listLeads,
  listMessages,
  upsertLead,
} from './store.js'

const isProd = process.env.NODE_ENV === 'production'
// Render and most hosts inject PORT; default 3001 for local production tests.
const port = Number(process.env.PORT) || 3001
const adminKey = process.env.ADMIN_API_KEY || ''
// Bind all interfaces so cloud hosts can route traffic to the process.
const hostname = process.env.HOST || '0.0.0.0'

const app = new Hono()

app.use('*', logger())

if (!isProd) {
  app.use(
    '/api/*',
    cors({
      origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
      allowMethods: ['GET', 'POST', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'X-Admin-Key'],
    }),
  )
}

app.get('/api/health', (c) =>
  c.json({
    ok: true,
    service: 'lumen-api',
    env: process.env.NODE_ENV || 'development',
    storage: dbInfo(),
  }),
)

const leadSchema = z.object({
  email: z.string().email().max(254),
  name: z.string().trim().max(120).optional(),
  source: z.string().trim().max(64).optional(),
  plan: z.string().trim().max(64).optional(),
})

const contactSchema = z.object({
  email: z.string().email().max(254),
  name: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10).max(5000),
})

app.post('/api/waitlist', async (c) => {
  let body: unknown
  try {
    body = await c.req.json()
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400)
  }

  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      400,
    )
  }

  try {
    const lead = upsertLead({
      email: parsed.data.email,
      name: parsed.data.name,
      source: parsed.data.source,
      plan: parsed.data.plan,
    })

    return c.json(
      {
        ok: true,
        message: 'You are on the list. We will be in touch soon.',
        id: lead.id,
      },
      201,
    )
  } catch (err) {
    console.error('waitlist error', err)
    return c.json({ error: 'Could not save signup. Try again.' }, 500)
  }
})

app.post('/api/contact', async (c) => {
  let body: unknown
  try {
    body = await c.req.json()
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400)
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      400,
    )
  }

  try {
    const row = createMessage({
      email: parsed.data.email,
      name: parsed.data.name,
      message: parsed.data.message,
    })

    return c.json(
      {
        ok: true,
        message: 'Message received. We will reply soon.',
        id: row.id,
      },
      201,
    )
  } catch (err) {
    console.error('contact error', err)
    return c.json({ error: 'Could not send message. Try again.' }, 500)
  }
})

app.get('/api/admin/leads', async (c) => {
  if (!adminKey || c.req.header('X-Admin-Key') !== adminKey) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  const leads = listLeads()
  return c.json({ ok: true, count: leads.length, leads })
})

app.get('/api/admin/messages', async (c) => {
  if (!adminKey || c.req.header('X-Admin-Key') !== adminKey) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  const messages = listMessages()
  return c.json({ ok: true, count: messages.length, messages })
})

if (isProd) {
  app.use('/*', serveStatic({ root: './dist' }))

  app.notFound(async (c) => {
    if (c.req.path.startsWith('/api/')) {
      return c.json({ error: 'Not found' }, 404)
    }

    const indexPath = path.join(process.cwd(), 'dist', 'index.html')
    if (fs.existsSync(indexPath)) {
      return c.html(fs.readFileSync(indexPath, 'utf8'))
    }

    return c.text('Frontend not built. Run npm run build first.', 500)
  })
}

console.log(
  `Lumen API listening on http://${hostname}:${port} (${isProd ? 'production' : 'development'})`,
)
console.log(`Data store: ${dbInfo().dbPath}`)

serve({
  fetch: app.fetch,
  port,
  hostname,
})
