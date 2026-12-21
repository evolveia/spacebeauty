import {
  getCachedAudio,
  getVoiceProfile,
  hasApiKeyConfigured,
  prepareSpeechText,
  setCachedAudio,
  streamSpeechViaLive,
  synthesizeSpeechUnary,
  wrapPcmInWav,
} from '../../server/concierge.js';

export async function POST(request: Request): Promise<Response> {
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

  const cacheKey = `${profile.code}:${profile.liveVoice}:${speechText}`;
  const cached = getCachedAudio(cacheKey);
  if (cached && cached.pcmBuffer.length > 0) {
    return new Response(new Uint8Array(cached.pcmBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Cache-Control': 'no-store',
        'X-Sample-Rate': '24000',
      },
    });
  }

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let aborted = false;
      let emittedBytes = 0;
      const onAbort = () => {
        aborted = true;
      };
      request.signal.addEventListener('abort', onAbort, { once: true });

      const pcm = await streamSpeechViaLive(
        speechText,
        profile,
        (chunk) => {
          if (aborted) return;
          try {
            emittedBytes += chunk.byteLength;
            controller.enqueue(new Uint8Array(chunk));
          } catch {
            // Stream closed downstream.
          }
        },
        request.signal,
      );

      request.signal.removeEventListener('abort', onAbort);

      if (aborted) {
        try {
          controller.close();
        } catch {
          // Ignore.
        }
        return;
      }

      if (pcm && pcm.length > 0) {
        const wavBuffer = wrapPcmInWav(pcm, 24000);
        setCachedAudio(cacheKey, {
          audioBase64: wavBuffer.toString('base64'),
          mimeType: 'audio/wav',
          pcmBuffer: pcm,
        });
        try {
          controller.close();
        } catch {
          // Ignore close error.
        }
        return;
      }

      // If live WebSocket returned no audio in serverless environment, fall back to HTTPS TTS seamlessly.
      if (emittedBytes === 0) {
        const fallbackAudio = await synthesizeSpeechUnary(speechText, profile);
        if (fallbackAudio && fallbackAudio.pcmBuffer.length > 0) {
          try {
            controller.enqueue(new Uint8Array(fallbackAudio.pcmBuffer));
            controller.close();
          } catch {
            // Ignore.
          }
          return;
        }
      }

      try {
        controller.error(new Error('No audio stream produced'));
      } catch {
        // Ignore.
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'application/octet-stream',
      'Cache-Control': 'no-store',
      'X-Sample-Rate': '24000',
    },
  });
}
