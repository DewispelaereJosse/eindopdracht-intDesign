import type { Config } from '@react-router/dev/config'

export default {
  // SPA-modus: geen server nodig, alle data is mock data in app/data.
  ssr: false,
} satisfies Config
