'use strict'

const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const HTML_PATH = path.join(__dirname, '..', 'index.html')
const html = fs.readFileSync(HTML_PATH, 'utf8')
const inlineScripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attrs, body]) => !attrs.includes('src=') && body.trim().length > 200)
const APP_SCRIPT = inlineScripts[inlineScripts.length - 1][2]

function createHarness() {
  const store = new Map()
  const sandbox = {
    window: {
      matchMedia: () => ({ matches: false }),
      addEventListener() {},
    },
    navigator: {},
    document: {
      documentElement: { classList: { contains: () => false, toggle() {}, add() {}, remove() {} } },
      addEventListener() {},
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
    },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
    Date,
    Math,
    JSON,
    Set,
    Map,
    Array,
    Object,
    Number,
    String,
    Boolean,
    Error,
    RegExp,
    setTimeout: () => 0,
    clearTimeout() {},
    console,
  }

  const ctx = vm.createContext(sandbox)
  const bridge = `
    ;({
      PAPERS,
      OSS_REPOS,
      UPSTREAM_PRS,
      DEFAULT_ACTIONS,
      STORAGE_KEY,
      THEME_KEY,
      actionsState,
      escapeHtml,
      loadActions,
      saveActions,
    })
  `
  return { app: vm.runInContext(`${APP_SCRIPT}\n${bridge}`, ctx, { filename: 'index.html' }), store }
}

describe('ohhyeongeun-master-dashboard data and logic', () => {
  it('validates Zenodo DOI format and uniqueness across all PAPERS entries', () => {
    const { app } = createHarness()
    assert.ok(app.PAPERS.length >= 11, 'Expected at least 11 paper entries')

    const ids = new Set()
    const dois = new Set()
    for (const p of app.PAPERS) {
      assert.ok(p.id && !ids.has(p.id), `Duplicate or empty paper id: ${p.id}`)
      ids.add(p.id)
      assert.ok(typeof p.name === 'string' && p.name.length > 0)
      if (p.status === 'minted') {
        assert.match(p.doi, /^10\.5281\/zenodo\.\d+$/, `Invalid Zenodo DOI for ${p.name}: ${p.doi}`)
        assert.ok(!dois.has(p.doi), `Duplicate DOI: ${p.doi}`)
        dois.add(p.doi)
      } else {
        assert.equal(p.status, 'pending')
      }
    }
  })

  it('validates OSS_REPOS and UPSTREAM_PRS link integrity', () => {
    const { app } = createHarness()
    assert.ok(Array.isArray(app.OSS_REPOS) && app.OSS_REPOS.length > 0)
    assert.ok(Array.isArray(app.UPSTREAM_PRS) && app.UPSTREAM_PRS.length > 0)

    for (const repo of app.OSS_REPOS) {
      assert.ok(repo.name && typeof repo.name === 'string')
      if (repo.url) assert.match(repo.url, /^https:\/\//)
    }
    for (const pr of app.UPSTREAM_PRS) {
      assert.ok(pr.repo && typeof pr.repo === 'string')
      if (pr.url) assert.match(pr.url, /^https:\/\/github\.com\//)
    }
  })

  it('escapes HTML metacharacters via escapeHtml', () => {
    const { app } = createHarness()
    assert.equal(app.escapeHtml('<img src=x onerror="alert(1)"> & test'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; test')
  })

  it('loads default actions and persists/recovers checklist state in localStorage', () => {
    const { app, store } = createHarness()
    const defaults = app.loadActions()
    assert.equal(defaults.length, app.DEFAULT_ACTIONS.length)

    const nextDone = !app.actionsState[0].done
    app.actionsState[0].done = nextDone
    app.saveActions()
    assert.equal(app.loadActions()[0].done, nextDone)

    store.set(app.STORAGE_KEY, '{broken-json')
    assert.equal(app.loadActions().length, app.DEFAULT_ACTIONS.length)
  })
})
