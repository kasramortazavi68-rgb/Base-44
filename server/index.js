import express from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'

const app = express()
const PORT = Number(process.env.PORT || 4000)
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data')
const STORE = path.join(DATA_DIR, 'inquiries.json')

app.use(express.json({ limit: '32kb' }))

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(STORE, 'utf8'))
  } catch {
    return []
  }
}

// Serialise writes so two simultaneous submissions cannot overwrite each other.
let writeQueue = Promise.resolve()
function append(record) {
  writeQueue = writeQueue.then(async () => {
    const all = await readAll()
    all.push(record)
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(STORE, JSON.stringify(all, null, 2))
    return record
  })
  return writeQueue
}

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.post('/api/inquiries', async (req, res) => {
  const body = req.body ?? {}
  const name = text(body.name, 120)
  const email = text(body.email, 160)
  const message = text(body.message, 2000)

  if (name.length < 2) return res.status(400).json({ error: 'لطفاً نام خود را وارد کنید.' })
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email))
    return res.status(400).json({ error: 'لطفاً یک ایمیل معتبر وارد کنید.' })
  if (message.length < 5)
    return res.status(400).json({ error: 'لطفاً نیاز خود را کوتاه توضیح دهید.' })

  const record = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    name,
    email,
    company: text(body.company, 160),
    phone: text(body.phone, 60),
    partNumber: text(body.partNumber, 120),
    vehicle: text(body.vehicle, 160),
    message,
  }

  await append(record)
  res.status(201).json({ id: record.id })
})

app.use('/api', (_req, res) => res.status(404).json({ error: 'مسیر یافت نشد' }))

app.listen(PORT, '0.0.0.0', () => {
  console.log(`inquiry api listening on ${PORT}`)
})
