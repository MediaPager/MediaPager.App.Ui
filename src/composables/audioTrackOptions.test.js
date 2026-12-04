import assert from 'node:assert/strict'
import test from 'node:test'
import { getAudioTrackOptions, getEnabledAudioTrackIndex } from './audioTrackOptions.js'

test('audio track options use the available labels and track kinds', () => {
  const tracks = [
    { label: 'English', language: 'en', kind: 'main', enabled: false },
    { label: '', language: 'fr', kind: 'commentary', enabled: true },
    { label: '', language: '', kind: '', enabled: false },
  ]

  const options = getAudioTrackOptions(tracks)

  assert.deepEqual(options, [
    { value: 0, label: 'English', enabled: false },
    { value: 1, label: 'fr · commentary', enabled: true },
    { value: 2, label: 'Audio 3', enabled: false },
  ])
  assert.equal(getEnabledAudioTrackIndex(options), 1)
})

test('audio track options handle missing and empty lists', () => {
  assert.deepEqual(getAudioTrackOptions(null), [])
  assert.deepEqual(getAudioTrackOptions([]), [])
  assert.equal(getEnabledAudioTrackIndex([]), null)
})
