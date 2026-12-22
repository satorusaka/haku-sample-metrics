import assert from 'node:assert/strict'
import test from 'node:test'
import { startModule } from 'haku-sdk/testing'

const settings = { address: 'http://192.168.1.20:8780/metrics', token: 'made-up-token' }
const GiB = 1024 ** 3
const media = { id: 'media', label: 'Media disk', availableBytes: 3 * GiB }

test('reports the free space of each volume, and one that disappears as unavailable', async () => {
  let volumes = [media, { id: 'archive', label: 'Archive disk', availableBytes: 5 * GiB }]
  await using module = await startModule({ settings, respond: () => Response.json({ volumes }) })
  assert.deepEqual((await module.catalog()).map(({ key, label }) => [key, label]), [['media', 'Media disk'], ['archive', 'Archive disk']])
  assert.deepEqual((await module.refresh()).map(({ value }) => value), [{ value: 3, unit: 'GiB' }, { value: 5, unit: 'GiB' }])
  assert.equal(module.requests[0]!.headers.authorization, 'Bearer made-up-token')
  volumes = [media]
  assert.deepEqual((await module.refresh()).map(({ value }) => value), [{ value: 3, unit: 'GiB' }, null])
})

test('fails clearly when the endpoint turns the token down', async () => {
  await using module = await startModule({ settings, respond: () => new Response('', { status: 401 }) })
  await assert.rejects(module.catalog(), /answered 401/)
})
