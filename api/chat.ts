import { runConciergeChatTurn } from '../server/concierge.js';

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      message?: unknown;
      lang?: unknown;
      clientName?: unknown;
      history?: unknown;
    };

    const result = await runConciergeChatTurn({
      message: typeof body.message === 'string' ? body.message : '',
      lang: typeof body.lang === 'string' ? body.lang.trim() : 'pt-BR',
      clientName: typeof body.clientName === 'string' ? body.clientName : undefined,
      history: Array.isArray(body.history) ? body.history : [],
    });

    if (!result.ok) {
      return Response.json({ error: result.error }, { status: result.status });
    }

    return Response.json({ reply: result.reply });
  } catch {
    return Response.json({ error: 'Unable to reach concierge at this moment.' }, { status: 502 });
  }
}
