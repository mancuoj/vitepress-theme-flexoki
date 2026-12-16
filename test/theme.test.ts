import assert from 'node:assert/strict'
import fsp from 'node:fs/promises'
import path from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url))
const ACCENTS = ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple', 'magenta'] as const

function collectDefinedVars(css: string): Set<string> {
  const defined = new Set<string>()
  for (const match of css.matchAll(/(--[a-z0-9-]+)\s*:/g)) {
    defined.add(match[1])
  }
  return defined
}

function collectReferencedVars(css: string): Set<string> {
  const referenced = new Set<string>()
  for (const match of css.matchAll(/var\((--[a-z0-9-]+)\)/g)) {
    referenced.add(match[1])
  }
  return referenced
}

describe('vitepress-theme-flexoki', () => {
  it('defines all referenced --flexoki-* tokens in index.css', async () => {
    const css = await fsp.readFile(path.join(ROOT_DIR, 'index.css'), 'utf-8')
    const defined = collectDefinedVars(css)
    const referenced = collectReferencedVars(css)

    assert.ok(defined.has('--flexoki-paper'))
    assert.ok(defined.has('--flexoki-black'))
    assert.ok(defined.has('--vp-c-bg'))
    assert.ok(defined.has('--vp-c-brand-1'))

    for (const token of referenced) {
      assert.ok(defined.has(token), `Missing token definition in index.css: ${token}`)
    }
  })

  it('ships valid accent stylesheets for all 8 Flexoki hues', async () => {
    const baseCss = await fsp.readFile(path.join(ROOT_DIR, 'index.css'), 'utf-8')
    const defined = collectDefinedVars(baseCss)

    for (const accent of ACCENTS) {
      const filePath = path.join(ROOT_DIR, 'accents', `${accent}.css`)
      const css = await fsp.readFile(filePath, 'utf-8')
      const referenced = collectReferencedVars(css)

      assert.match(css, /:root\s*\{/)
      assert.match(css, /\.dark\s*\{/)
      assert.match(css, /--vp-c-brand-1:/)
      assert.match(css, /--vp-c-brand-soft:/)

      for (const token of referenced) {
        assert.ok(defined.has(token), `Accent ${accent}.css references undefined token: ${token}`)
      }
    }
  })
})
