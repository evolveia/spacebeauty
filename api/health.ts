import { hasApiKeyConfigured } from '../server/concierge.js';

export function GET(): Response {
  return Response.json({
    ok: true,
    voiceConfigured: hasApiKeyConfigured(),
  });
}
