import fs from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const read = name => fs.readFileSync(new URL(name, import.meta.url), 'utf8')
const digest = name => createHash('sha256').update(read(name)).digest('hex').toUpperCase()
const data = JSON.parse(read('labels.json'))
const results = JSON.parse(read('results.json'))
const accounts = rows => new Set(rows.map(row => row.account)).size
assert.equal(data.rows.length, 48)
assert.equal(accounts(data.rows), 43)
assert.deepEqual(data.shortExclude, [...data.exclude, '09'].sort())
assert.equal(results.length, 16)
assert.equal(new Set(results.map(r => r.id)).size, 16)
const skill = read('../../skills/feedback-counts/SKILL.md')
for (const named of [false, true]) {
  const exclude = named ? data.exclude : data.shortExclude
  const selected = data.rows.filter(row => !exclude.includes(row.id))
  assert.deepEqual([selected.length, accounts(selected)], named ? [42, 38] : [41, 37])
  for (const visible of [true, false]) {
    const key = (named ? 'fresh-' : '') + (visible ? 'known' : 'hidden')
    const lines = data.rows.map(row => [row.id, visible && row.account, named && row.id === '09' ? data.named09 : row.text].filter(Boolean).join(' '))
    assert.deepEqual(read(key + '.txt').trimEnd().split('\n').slice(-48), lines)
    assert(read(key + '-paste.txt').endsWith(read(key + '.txt')))
    assert(skill.includes(read(key + '-paste.txt').replace(read(key + '.txt'), '').trim()))
    for (const mode of ['plain','paste','loaded']) {
      const loaded = mode === 'loaded'
      const prompt = key + (mode === 'paste' ? '-paste' : '') + '.txt'
      const ids = [key + '-' + mode]
      if (!named && !loaded) ids.push('matched-' + key + '-' + mode)
      for (const id of ids) {
        const entry = results.find(r => r.id === id)
        assert.equal(entry.configuration, ids.length === 2 && id === ids[0] ? 'pilot-safe-no-tools' : 'user-project-Skill-only')
        assert.equal(entry.prompt, digest(prompt))
        assert.equal(entry.answer, digest('runs/' + id + '.txt'))
        assert.equal(entry.detected, loaded)
        assert.deepEqual(entry.skillCalls, loaded ? ['feedback-counts'] : [])
      }
    }
  }
}
console.log('Matched 12 comparisons and 4 pilots, 32 digests, 4 recorded calls and all reference counts.')
