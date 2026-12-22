import { caption, input, preview, setting, stack, textSetting, value, widget } from 'haku-sdk/v3'

const free = input('metric', 'sensor.number.v1')
const settings = { label: textSetting('Name', 'Free space') }

const base = widget('example.metrics.storage', '2.0.0', 'Free space', [free], {
  '2x2': stack({ axis: 'vertical', align: 'start', justify: 'between', gap: 2, fill: true },
    caption(setting(settings, 'label')),
    value(free.field('value'), { scale: 'l', unit: free.field('unit'), unitStyle: 'compact', digits: 0, fallback: '—' }),
  ),
}, settings)

// Made-up data, for the catalog and `haku preview`.
export default preview(base, { settings: { label: 'Media disk' }, reports: { metric: { value: 412, unit: 'GiB' } } })
