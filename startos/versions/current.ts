import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.2.0:9',
  releaseNotes: {
    en_US:
      'Security update for the MCP server: updates axios to 1.23.0, cross-spawn to 7.1.2 and hono to 4.13.28 to fix published advisories. No change to listmonk, settings or data.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
