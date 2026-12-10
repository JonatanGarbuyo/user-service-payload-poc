#!/usr/bin/env node
import { createHash } from 'node:crypto'
import { readFileSync, readlinkSync, realpathSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const root = resolve(import.meta.dirname, '..')
const lock = JSON.parse(readFileSync(resolve(root, 'skills-lock.json'), 'utf8'))
assert.equal(lock.source, 'mattpocock/skills')
assert.match(lock.upstreamCommit, /^[a-f0-9]{40}$/)

let verifiedFiles = 0
for (const [name, skill] of Object.entries(lock.skills)) {
  assert.ok(skill.files['SKILL.md'], `Missing SKILL.md pin for ${name}`)
  for (const [relativePath, expectedSha] of Object.entries(skill.files)) {
    const absolutePath = resolve(root, '.agents/skills', name, relativePath)
    const content = readFileSync(absolutePath)
    const header = Buffer.from(`blob ${content.byteLength}\0`)
    const actualSha = createHash('sha1').update(header).update(content).digest('hex')
    assert.equal(actualSha, expectedSha, `Vendored content drift: ${name}/${relativePath}`)
    verifiedFiles++
  }
  const link = resolve(root, '.claude/skills', name)
  assert.equal(readlinkSync(link), `../../.agents/skills/${name}`)
  assert.equal(realpathSync(link), realpathSync(resolve(root, '.agents/skills', name)))
}
assert.ok(statSync(resolve(root, '.claude/skills/payload/SKILL.md')).isFile(), 'Existing Payload skill missing')
console.log(`Verified ${verifiedFiles} upstream Git blob hashes across ${Object.keys(lock.skills).length} skills; Claude links and Payload skill present.`)
