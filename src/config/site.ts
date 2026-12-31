/**
 * Centralized Site Configuration
 * Single source of truth for base canonical domain and absolute URLs.
 * To change domain in the future, update VITE_SITE_URL in .env or modify the default fallback here.
 */
const envCandidate =
  (typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
  '';

const rawEnvSiteUrl =
  envCandidate &&
  !envCandidate.includes('workers.dev') &&
  !envCandidate.includes('pages.dev')
    ? envCandidate
    : 'https://omnimetricshub.com';

export const SITE_URL: string = rawEnvSiteUrl.trim().replace(/\/+$/, '');

export const SITE_CONFIG = {
  name: 'OmniMetrics Hub',
  siteUrl: SITE_URL,
  logoUrl: `${SITE_URL}/assets/images/logo.png`,
  contactEmail: 'djaoutfouad19762321@gmail.com',
  defaultOgImage: `${SITE_URL}/assets/images/og-image.png`,
  emailjs: {
    serviceId: 'service_qfoy2xa',
    templateId: 'template_rza5fvr',
    publicKey: 'EKAHPvvVCQPeT4Szb',
  },
};

/**
 * Generates an absolute URL from a given relative path using the centralized site URL.
 * Policy: Root path returns trailing slash ('https://omnimetricshub.com/'),
 * and all subpaths strictly include trailing slash ('https://omnimetricshub.com/tools/slug/'),
 * while static asset files (.xml, .txt, .svg, .png) preserve standard file endings without slash.
 */
export function getAbsoluteUrl(path: string = ''): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') {
    return `${SITE_URL}/`;
  }
  // Check if it's a file extension like .xml, .txt, .png, .svg
  if (/\.[a-zA-Z0-9]+$/.test(trimmed)) {
    const cleanPath = trimmed.replace(/^\/+/, '');
    return `${SITE_URL}/${cleanPath}`;
  }
  const cleanPath = trimmed.replace(/^\/+|\/+$/g, '');
  return `${SITE_URL}/${cleanPath}/`;
}
