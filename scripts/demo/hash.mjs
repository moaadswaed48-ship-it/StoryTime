// Prints the stored password hash of the preview's demo account (src/data/local/demo.ts): the same scheme as
// hashPassword() in src/data/local/server.ts, SHA-256 of `${salt}:${password}`, hex.
import { createHash } from 'node:crypto'
const salt = 'storytime-demo-preview-salt'
const password = 'storytime2026'
console.log(createHash('sha256').update(`${salt}:${password}`).digest('hex'))
