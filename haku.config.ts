import { defineExtension } from 'haku-sdk/extension'
import complication from './src/complication.ts'
import widget from './src/widget.ts'

export default defineExtension({
  id: 'example.metrics',
  title: 'Sample storage metrics',
  description: 'Free space on the volumes a small server on your network lists.',
  icon: 'hard_drive',
  iconFile: 'icon.png',
  repository: 'satorusaka/haku-sample-metrics',
  version: '3.3.0',
  haku: '0.3.0',
  widgets: [widget],
  complications: [complication],
  settings: [
    { key: 'address', label: 'Metrics address', type: 'address', help: 'The JSON endpoint on your network, such as http://192.168.1.20:8780/metrics' },
    { key: 'token', label: 'Token', secret: true, help: 'Sent as a bearer token, only to the metrics address' },
  ],
  runtime: {
    module: 'src/module.ts',
    refreshSeconds: 15,
    local: [{ setting: 'address', protocols: ['http', 'https'], purpose: 'Reads free space from your metrics endpoint' }],
    sendTo: { token: ['local:address'] },
    storageBytes: 0,
  },
})
