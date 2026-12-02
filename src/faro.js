import { initializeFaro, getWebInstrumentations } from '@grafana/faro-react'
import { TracingInstrumentation } from '@grafana/faro-web-tracing'
import { ReplayInstrumentation } from '@grafana/faro-instrumentation-replay'

initializeFaro({
  url: 'https://faro-collector-prod-us-east-2.grafana.net/collect/dd5621e006693f12e9e43ee71230ecd2',
  app: {
    name: 'meath-sample-app',
    version: '0.1.0',
    environment: import.meta.env.MODE,
  },
  instrumentations: [...getWebInstrumentations(), new TracingInstrumentation(), new ReplayInstrumentation()],
  ignoreErrors: [
    // Layout quirks — harmless, not real errors
    /^ResizeObserver loop limit exceeded$/,
    /^ResizeObserver loop completed with undelivered notifications$/,
    // Cross-origin scripts with no useful stack
    /^Script error\.$/,
    // Browser extension interference
    /chrome-extension:\/\//,
    /moz-extension:\/\//,
  ],
})
