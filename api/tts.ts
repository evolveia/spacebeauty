import {
  getVoiceProfile,
  hasApiKeyConfigured,
  prepareSpeechText,
  synthesizeSpeechUnary,
} from '../server/concierge.js';

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      text?: unknown;
      lang?: unknown;
    };

    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    const rawLang = typeof body.lang === 'string' ? body.lang.trim() : 'pt-BR';

    if (!rawText) {
      return Response.json({ error: 'Text is required', fallback: true }, { status: 400 });
    }

    if (!hasApiKeyConfigured()) {
      return Response.json(
        { error: 'Voice service not configured.', fallback: true },
        { status: 503 },
      );
    }

    const profile = getVoiceProfile(rawLang);
    const speechText = prepareSpeechText(rawText, profile.code);
    if (!speechText) {
      return Response.json({ error: 'Text is required', fallback: true }, { status: 400 });
    }

    const generated = await synthesizeSpeechUnary(speechText, profile);
    if (!generated) {
      return Response.json(
        { error: 'No audio returned by speech model.', fallback: true },
        { status: 502 },
      );
    }

    return Response.json({
      audioBase64: generated.audioBase64,
      mimeType: generated.mimeType,
    });
  } catch {
    return Response.json(
      { error: 'Speech synthesis request failed.', fallback: true },
      { status: 502 },
    );
  }
}
