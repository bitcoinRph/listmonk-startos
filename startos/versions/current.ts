import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.2.0:10',
  releaseNotes: {
    en_US:
      'Updates the StartOS SDK to 5.0.1. This removes vulnerable zod, brace-expansion and js-yaml copies from the package. Needs StartOS 0.4.3 or later. No change to listmonk, settings or data.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
