'use strict'

const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const htmlPath = path.join(__dirname, '..', 'index.html')
const html = fs.readFileSync(htmlPath, 'utf8')

assert.match(html, /^<!doctype html>/i, 'index.html must start with <!doctype html>')
assert.match(html, /<meta\s+charset="utf-8"/i, 'index.html must declare UTF-8 charset')
assert.match(html, /<title>[\s\S]*?<\/title>/i, 'index.html must define a <title>')

// Privacy leak guards matching README policy (no private IPs, emails, or local home paths)
assert.doesNotMatch(
  html,
  /\b(?:100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)\b/,
  'Public dashboard must not contain Tailscale CGNAT or RFC1918 private IPs'
)
assert.doesNotMatch(
  html,
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/,
  'Public dashboard must not contain personal email addresses'
)
assert.doesNotMatch(
  html,
  /(?:\/Users\/[A-Za-z0-9._-]+|C:\\Users\\[A-Za-z0-9._-]+)/,
  'Public dashboard must not contain local filesystem home paths'
)

const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
let inlineValidated = 0
for (const [idx, [, attrs, body]] of scripts.entries()) {
  if (!attrs.includes('src=') && body.trim()) {
    new vm.Script(body, { filename: `index.html#script-${idx}` })
    inlineValidated += 1
  }
}
assert.ok(inlineValidated >= 1, 'At least one inline script block must be syntax-checked')

console.log(`PASS · HTML structure, privacy leak guard, and ${inlineValidated} inline JS blocks`)
