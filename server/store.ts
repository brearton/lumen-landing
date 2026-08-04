import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

export type Lead = {
  id: string
  email: string
  name: string | null
  source: string
  plan: string | null
  createdAt: string
}

export type ContactMessage = {
  id: string
  email: string
  name: string | null
  message: string
  createdAt: string
}

type DbShape = {
  leads: Lead[]
  messages: ContactMessage[]
}

const dataDir = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(process.cwd(), 'data')

const dbPath = path.join(dataDir, 'store.json')

function ensureDb(): DbShape {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(dbPath)) {
    const empty: DbShape = { leads: [], messages: [] }
    fs.writeFileSync(dbPath, JSON.stringify(empty, null, 2), 'utf8')
    return empty
  }

  try {
    const raw = fs.readFileSync(dbPath, 'utf8')
    const parsed = JSON.parse(raw) as DbShape
    return {
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    }
  } catch {
    const empty: DbShape = { leads: [], messages: [] }
    fs.writeFileSync(dbPath, JSON.stringify(empty, null, 2), 'utf8')
    return empty
  }
}

function save(db: DbShape) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8')
}

function id() {
  return crypto.randomUUID()
}

export function upsertLead(input: {
  email: string
  name?: string | null
  source?: string
  plan?: string | null
}): Lead {
  const db = ensureDb()
  const email = input.email.toLowerCase()
  const existing = db.leads.find((l) => l.email === email)

  if (existing) {
    if (input.name) existing.name = input.name
    if (input.plan) existing.plan = input.plan
    if (input.source) existing.source = input.source
    save(db)
    return existing
  }

  const lead: Lead = {
    id: id(),
    email,
    name: input.name ?? null,
    source: input.source || 'waitlist',
    plan: input.plan ?? null,
    createdAt: new Date().toISOString(),
  }
  db.leads.unshift(lead)
  save(db)
  return lead
}

export function createMessage(input: {
  email: string
  name?: string | null
  message: string
}): ContactMessage {
  const db = ensureDb()
  const row: ContactMessage = {
    id: id(),
    email: input.email.toLowerCase(),
    name: input.name ?? null,
    message: input.message,
    createdAt: new Date().toISOString(),
  }
  db.messages.unshift(row)
  save(db)
  return row
}

export function listLeads(limit = 500): Lead[] {
  return ensureDb().leads.slice(0, limit)
}

export function listMessages(limit = 500): ContactMessage[] {
  return ensureDb().messages.slice(0, limit)
}

export function dbInfo() {
  return { dataDir, dbPath }
}
