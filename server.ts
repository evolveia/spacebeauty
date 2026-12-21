import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { injectSocialMeta, resolveRequestOrigin } from './server/meta';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type ConciergeModule = typeof import('./server/concierge');

let conciergePromise: Promise<ConciergeModule> | null = null;
function loadConcierge(): Promise<ConciergeModule> {
  if (!conciergePromise) {
    conciergePromise = import('./server/concierge');
  }
  return conciergePromise;
}

function readCliFlag(flag: string): string | undefined {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === flag && args[i + 1]) return args[i + 1];
    if (arg.startsWith(`${flag}=`)) return arg.slice(flag.length + 1);
  }
  return undefined;
}

function shouldServeHtmlShell(req: Request): boolean {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  if (req.path.startsWith('/api/')) return false;
  if (req.path.startsWith('/@')) return false;
  if (req.path.startsWith('/src/')) return false;
  if (req.path.startsWith('/assets/')) return false;
  if (req.path.startsWith('/node_modules/')) return false;
  if (path.extname(req.path)) return false;
  return true;
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(readCliFlag('--port') || process.env.PORT) || 3000;
  const host = readCliFlag('--host') || '0.0.0.0';
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', true);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', async (_req: Request, res: Response) => {
    const { hasApiKeyConfigured } = await loadConcierge();
    res.json({ ok: true, voiceConfigured: hasApiKeyConfigured() });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const { runConciergeChatTurn } = await loadConcierge();
    const rawLang = typeof req.body?.lang === 'string' ? req.body.lang.trim() : 'pt-BR';
    const result = await runConciergeChatTurn({
      message: typeof req.body?.message === 'string' ? req.body.message : '',
      lang: rawLang,
      clientName: typeof req.body?.clientName === 'string' ? req.body.clientName : undefined,
      history: Array.isArray(req.body?.history) ? req.body.history : [],
    });

    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    res.json({ reply: result.reply });
  });

  app.post('/api/tts/stream', async (req: Request, res: Response) => {
    const {
      getCachedAudio,
      getVoiceProfile,
      prepareSpeechText,
      setCachedAudio,
      streamSpeechViaLive,
      synthesizeSpeechUnary,
      wrapPcmInWav,
    } = await loadConcierge();

    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const rawLang = typeof req.body?.lang === 'string' ? req.body.lang.trim() : 'pt-BR';

    if (!rawText) {
      res.status(400).json({ error: 'Text is required', fallback: true });
      return;
    }

    const profile = getVoiceProfile(rawLang);
    const speechText = prepareSpeechText(rawText, profile.code);
    if (!speechText) {
      res.status(400).json({ error: 'Text is required', fallback: true });
      return;
    }

    const cacheKey = `${profile.code}:${profile.liveVoice}:${speechText}`;
    const cached = getCachedAudio(cacheKey);
    if (cached && cached.pcmBuffer.length > 0) {
      res.status(200);
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Sample-Rate', '24000');
      res.write(cached.pcmBuffer);
      res.end();
      return;
    }

    const controller = new AbortController();
    res.on('close', () => {
      if (!res.writableEnded) {
        controller.abort();
      }
    });

    let headersSent = false;
    const ensureStreamHeaders = () => {
      if (headersSent || res.headersSent) return;
      headersSent = true;
      res.status(200);
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Sample-Rate', '24000');
      res.flushHeaders?.();
    };

    const pcm = await streamSpeechViaLive(
      speechText,
      profile,
      (chunk) => {
        if (controller.signal.aborted || res.writableEnded) return;
        ensureStreamHeaders();
        res.write(chunk);
      },
      controller.signal,
    );

    if (controller.signal.aborted) {
      if (!res.writableEnded) res.end();
      return;
    }

    if (pcm && pcm.length > 0) {
      const wavBuffer = wrapPcmInWav(pcm, 24000);
      setCachedAudio(cacheKey, {
        audioBase64: wavBuffer.toString('base64'),
        mimeType: 'audio/wav',
        pcmBuffer: pcm,
      });
      if (!res.writableEnded) res.end();
      return;
    }

    if (!headersSent && !res.headersSent) {
      const generated = await synthesizeSpeechUnary(speechText, profile);
      if (generated && generated.pcmBuffer.length > 0) {
        ensureStreamHeaders();
        res.write(generated.pcmBuffer);
        res.end();
        return;
      }
      res.status(502).json({
        error: 'No audio returned by voice model.',
        fallback: true,
      });
    } else if (!res.writableEnded) {
      res.end();
    }
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    const { getVoiceProfile, prepareSpeechText, synthesizeSpeechUnary } = await loadConcierge();

    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const rawLang = typeof req.body?.lang === 'string' ? req.body.lang.trim() : 'pt-BR';

    if (!rawText) {
      res.status(400).json({ error: 'Text is required', fallback: true });
      return;
    }

    const profile = getVoiceProfile(rawLang);
    const speechText = prepareSpeechText(rawText, profile.code);
    if (!speechText) {
      res.status(400).json({ error: 'Text is required', fallback: true });
      return;
    }

    try {
      const generated = await synthesizeSpeechUnary(speechText, profile);
      if (!generated) {
        res.status(502).json({
          error: 'No audio returned by speech model.',
          fallback: true,
        });
        return;
      }

      res.json({
        audioBase64: generated.audioBase64,
        mimeType: generated.mimeType,
      });
    } catch {
      res.status(502).json({
        error: 'Speech synthesis request failed.',
        fallback: true,
      });
    }
  });

  if (!isProd) {
    // Initialize Vite immediately while binding port 3000 right away so health checks never time out.
    const viteServerPromise = import('vite').then(({ createServer }) =>
      createServer({
        server: { middlewareMode: true },
        appType: 'spa',
      }),
    );

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      try {
        const vite = await viteServerPromise;
        if (shouldServeHtmlShell(req)) {
          const indexPath = path.resolve(__dirname, 'index.html');
          const template = fs.readFileSync(indexPath, 'utf-8');
          const transformed = await vite.transformIndexHtml(req.originalUrl, template);
          const origin = resolveRequestOrigin({
            headers: req.headers,
            protocol: req.protocol,
          });
          const html = injectSocialMeta(transformed, origin);
          res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
          return;
        }
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    let cachedDistHtml: string | null = null;

    app.use(
      express.static(distDir, {
        index: false,
      }),
    );

    app.get('*', (req: Request, res: Response) => {
      if (!cachedDistHtml && fs.existsSync(indexHtmlPath)) {
        cachedDistHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      }
      if (!cachedDistHtml) {
        res.status(404).send('Build output not found.');
        return;
      }
      const origin = resolveRequestOrigin({
        headers: req.headers,
        protocol: req.protocol,
      });
      const html = injectSocialMeta(cachedDistHtml, origin);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    });
  }

  const server = app.listen(port, host, () => {
    console.log(`Space Beauty server listening on http://${host}:${port}`);
  });

  server.on('error', (err) => {
    console.error('Server listen error:', err);
    process.exit(1);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
