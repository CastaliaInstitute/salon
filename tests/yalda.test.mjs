import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const divan = JSON.parse(readFileSync(new URL('../src/data/yalda.json', import.meta.url), 'utf8'))

test('Yalda covers every Ganjoor ghazal and preserves complete couplets', () => {
  assert.equal(divan.length, 495)
  let count = 0
  for (const [index, poem] of divan.entries()) {
    assert.equal(poem.number, index + 1)
    assert.ok(poem.fa.length >= 2 && poem.fa.length % 2 === 0, 'Incomplete ghazal ' + poem.number)
    for (const line of poem.fa) assert.match(line, /\p{Script=Arabic}/u)
    assert.match(poem.en, /[a-z]/i)
    assert.doesNotMatch(poem.en, /placeholder/i)
    assert.ok(['garden', 'road', 'dawn'].includes(poem.scene))
    count += poem.fa.length / 2
  }
  assert.equal(count, 4192)
  assert.equal(new Set(divan.map(poem => poem.en)).size, divan.length)
})
