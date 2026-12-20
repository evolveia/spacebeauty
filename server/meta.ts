export const OG_IMAGE_PATH = '/assets/brand/og-space-beauty.png';
export const LOGO_IMAGE_PATH = '/assets/brand/space-beauty-logo.png';

export function normalizeOrigin(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'MY_APP_URL' || trimmed === 'MY_SITE_URL') return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname) return null;
    return parsed.origin.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

export function isLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  return host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '::1';
}

export function resolveBuildOrigin(env: NodeJS.ProcessEnv = process.env): string | null {
  const candidates = [
    env.SITE_URL,
    env.VITE_SITE_URL,
    env.VERCEL_PROJECT_PRODUCTION_URL,
    env.VERCEL_BRANCH_URL,
    env.VERCEL_URL,
    env.APP_URL,
  ];
  for (const candidate of candidates) {
    const origin = normalizeOrigin(candidate);
    if (origin) return origin;
  }
  return null;
}

export function resolveRequestOrigin(options: {
  env?: NodeJS.ProcessEnv;
  headers: Record<string, string | string[] | undefined>;
  protocol?: string;
}): string | null {
  const env = options.env ?? process.env;
  const explicitSiteUrl = normalizeOrigin(env.SITE_URL || env.VITE_SITE_URL);
  if (explicitSiteUrl) return explicitSiteUrl;

  const rawFwdHost = options.headers['x-forwarded-host'];
  const fwdHost = Array.isArray(rawFwdHost) ? rawFwdHost[0] : rawFwdHost;
  const rawHost = fwdHost || (Array.isArray(options.headers.host) ? options.headers.host[0] : options.headers.host);
  const host = rawHost?.split(',')[0]?.trim();

  if (host) {
    const hostWithoutPort = host.split(':')[0] ?? host;
    const rawFwdProto = options.headers['x-forwarded-proto'];
    const fwdProto = (Array.isArray(rawFwdProto) ? rawFwdProto[0] : rawFwdProto)?.split(',')[0]?.trim();
    const proto =
      fwdProto === 'https' || fwdProto === 'http'
        ? fwdProto
        : !isLocalHostname(hostWithoutPort)
          ? 'https'
          : options.protocol === 'https'
            ? 'https'
            : 'http';

    if (!isLocalHostname(hostWithoutPort)) {
      return normalizeOrigin(`${proto}://${host}`);
    }
  }

  const envFallback = resolveBuildOrigin(env);
  if (envFallback) return envFallback;

  if (host) {
    return normalizeOrigin(`http://${host}`);
  }
  return null;
}

export function injectSocialMeta(html: string, origin: string | null): string {
  if (!origin) return html;
  const cleanOrigin = origin.replace(/\/+$/, '');
  const siteUrl = `${cleanOrigin}/`;
  const ogImageUrl = `${cleanOrigin}${OG_IMAGE_PATH}`;
  const logoImageUrl = `${cleanOrigin}${LOGO_IMAGE_PATH}`;

  let result = html;
  if (/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i.test(result)) {
    result = result.replace(/(<link\s+rel="canonical"\s+href=")([^"]*)(")/i, `$1${siteUrl}$3`);
  } else {
    result = result.replace(/<\/head>/i, `    <link rel="canonical" href="${siteUrl}" />\n  </head>`);
  }

  return result
    .replace(
      /(<meta\s+property="og:url"\s+content=")([^"]*)(")/i,
      `$1${siteUrl}$3`,
    )
    .replace(
      /(<meta\s+property="og:image"\s+content=")([^"]*)(")/i,
      `$1${ogImageUrl}$3`,
    )
    .replace(
      /(<meta\s+property="og:image:secure_url"\s+content=")([^"]*)(")/i,
      `$1${ogImageUrl}$3`,
    )
    .replace(
      /(<meta\s+name="twitter:url"\s+content=")([^"]*)(")/i,
      `$1${siteUrl}$3`,
    )
    .replace(
      /(<meta\s+name="twitter:image"\s+content=")([^"]*)(")/i,
      `$1${ogImageUrl}$3`,
    )
    .replace(
      /("url"\s*:\s*")([^"]*)(")/g,
      `$1${siteUrl}$3`,
    )
    .replace(
      /("image"\s*:\s*")([^"]*\/assets\/brand\/og-space-beauty\.png)(")/g,
      `$1${ogImageUrl}$3`,
    )
    .replace(
      /("logo"\s*:\s*")([^"]*\/assets\/brand\/space-beauty-logo\.png)(")/g,
      `$1${logoImageUrl}$3`,
    );
}
