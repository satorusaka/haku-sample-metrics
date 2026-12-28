import { concat, defineComplication, fmt, input, setting, textSetting } from 'haku-sdk/widgets'

const free = input('metric', 'sensor.number.v1')
const settings = { label: textSetting('Name', 'Free space') }
const name = setting(settings, 'label')
const text = concat(fmt.number(free.field('value')), ' GiB free')

// A reading for a full page. A setting called `label` starts as the volume's own name.
export default defineComplication({
  key: 'example.metrics.free-space', release: '1.0.0', title: 'Free space', shape: 'inline', inputs: [free], settings,
  content: { icon: 'hard_drive', text, label: name, spoken: concat(name, ' has ', ...text), short: name },
  preview: { settings: { label: 'Media disk' }, reports: { metric: { value: 412, unit: 'GiB' } } },
})
