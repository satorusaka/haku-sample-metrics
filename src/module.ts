// The free space of each volume that a JSON endpoint on your network lists, in GiB. The endpoint answers
// { "volumes": [{ "id": "media", "label": "Media disk", "availableBytes": 2147483648 }] }.
import { defineRuntimeModule } from 'haku-sdk/runtime'
import type { RuntimeContext } from 'haku-sdk/runtime'

type Volume = { id: string; label?: string; availableBytes?: number }
type Settings = { address: string }
const GiB = 1024 ** 3

async function volumes(ctx: RuntimeContext<Settings>) {
  // Haku puts the token in place of the handle, and only for the address the Owner typed.
  const response = await ctx.fetch(ctx.settings.address, { headers: { authorization: `Bearer ${ctx.secret('token')}` } })
  if (!response.ok) throw new Error(`The metrics endpoint answered ${response.status}.`)
  const body = await response.json<{ volumes?: Volume[] }>()
  if (!Array.isArray(body?.volumes)) throw new Error('The answer has no volumes list.')
  return body.volumes.filter(volume => typeof volume?.id === 'string' && volume.id).slice(0, 100)
}

export const { catalog, refresh } = defineRuntimeModule<Settings>({
  async catalog(ctx) {
    return (await volumes(ctx)).map(({ id, label }, order) => ({
      key: id, label: String(label || id).slice(0, 120), icon: 'hard_drive', capabilities: ['sensor.number.v1'], order,
    }))
  },
  // A failed read throws, so the last values stay and go stale. A volume that's gone reads as unavailable.
  async refresh(ctx, keys) {
    const listed = new Map((await volumes(ctx)).map(volume => [volume.id, volume]))
    return keys.map(key => {
      const bytes = listed.get(key)?.availableBytes
      return { key, capability: 'sensor.number.v1', value: typeof bytes === 'number' ? { value: bytes / GiB, unit: 'GiB' } : null }
    })
  },
})
