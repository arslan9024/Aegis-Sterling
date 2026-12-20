export const ZOE_ENGINE_CONFIG = Object.freeze({
  serverBaseUrl: process.env.WHITE_CAVES_SERVER_URL || 'http://localhost:5001',
  apiTimeoutMs: 1500,
  slaCeilingMinutes: 15,
  teamTag: 'ZOE_AICC_SANCTUM',
  routes: Object.freeze({
    healthLive: '/health/live',
    tmsTasks: '/api/v1/tms/tasks',
    leads: '/api/v1/leads',
  }),
  status: Object.freeze({
    live: 'LIVE_OPERATIONAL',
    offline: 'OFFLINE_SERVER',
    warn: 'WARN',
  }),
});
