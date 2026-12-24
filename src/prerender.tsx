import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { Resvg } from '@resvg/resvg-js';
import App from './App';
import { getAllStaticRoutes, getRouteMetadata, TOOL_ALIAS_MAP, ARTICLE_ALIAS_MAP } from './utils/routeMetadata';
import { getAbsoluteUrl, SITE_URL, SITE_CONFIG } from './config/site';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

const CANONICAL_FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <defs>
    <clipPath id="om-fav-clip">
      <circle cx="50" cy="50" r="36.5" />
    </clipPath>
  </defs>
  <g clip-path="url(#om-fav-clip)">
    <rect x="25.5" y="59" width="13" height="32" rx="2.6" fill="#059669" />
    <rect x="43.5" y="45" width="13" height="46" rx="2.6" fill="#059669" />
    <rect x="61.5" y="30" width="13" height="61" rx="2.6" fill="#059669" />
  </g>
  <circle cx="50" cy="50" r="41" stroke="#0B2440" stroke-width="10" />
</svg>
`;

const APPLE_TOUCH_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <rect width="100" height="100" fill="#FFFFFF" />
  <defs>
    <clipPath id="om-apple-clip">
      <circle cx="50" cy="50" r="36.5" />
    </clipPath>
  </defs>
  <g transform="translate(10 10) scale(0.8)">
    <g clip-path="url(#om-apple-clip)">
      <rect x="25.5" y="59" width="13" height="32" rx="2.6" fill="#059669" />
      <rect x="43.5" y="45" width="13" height="46" rx="2.6" fill="#059669" />
      <rect x="61.5" y="30" width="13" height="61" rx="2.6" fill="#059669" />
    </g>
    <circle cx="50" cy="50" r="41" stroke="#0B2440" stroke-width="10" />
  </g>
</svg>
`;

const OG_IMAGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#0B2440" />
  <circle cx="1080" cy="90" r="240" fill="#059669" fill-opacity="0.12" />
  <circle cx="120" cy="560" r="220" fill="#059669" fill-opacity="0.10" />
  <rect x="64" y="64" width="1072" height="502" rx="32" fill="#0F2E52" stroke="#1E4470" stroke-width="2" />
  <defs>
    <clipPath id="om-og-clip">
      <circle cx="50" cy="50" r="36.5" />
    </clipPath>
  </defs>
  <g transform="translate(128 195) scale(2.4)">
    <g clip-path="url(#om-og-clip)">
      <rect x="25.5" y="59" width="13" height="32" rx="2.6" fill="#059669" />
      <rect x="43.5" y="45" width="13" height="46" rx="2.6" fill="#059669" />
      <rect x="61.5" y="30" width="13" height="61" rx="2.6" fill="#059669" />
    </g>
    <circle cx="50" cy="50" r="41" stroke="#FFFFFF" stroke-width="10" />
  </g>
  <text x="415" y="290" fill="#FFFFFF" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif" font-size="68" font-weight="700">OmniMetrics Hub</text>
  <text x="415" y="362" fill="#34D399" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif" font-size="32" font-weight="600">Financial &amp; Business Calculators</text>
  <text x="415" y="424" fill="#CBD5E1" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif" font-size="24">15 Free Precision Tools &amp; Formula Guides • omnimetricshub.com</text>
</svg>
`;

function buildIcoFromPngs(frames: Array<{ size: number; png: Buffer }>): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type: 1 = ICO
  header.writeUInt16LE(frames.length, 4); // Image count

  const dirEntries: Buffer[] = [];
  let offset = 6 + frames.length * 16;

  for (const frame of frames) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(frame.size >= 256 ? 0 : frame.size, 0); // Width
    entry.writeUInt8(frame.size >= 256 ? 0 : frame.size, 1); // Height
    entry.writeUInt8(0, 2); // Color palette
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(frame.png.length, 8); // Image data size
    entry.writeUInt32LE(offset, 12); // Offset to image data
    dirEntries.push(entry);
    offset += frame.png.length;
  }

  return Buffer.concat([header, ...dirEntries, ...frames.map((f) => f.png)]);
}

function renderSvgToPng(svg: string, width: number): Buffer {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
  });
  return Buffer.from(resvg.render().asPng());
}

function generateBrandFaviconAssets(): void {
  const icon16 = renderSvgToPng(CANONICAL_FAVICON_SVG, 16);
  const icon32 = renderSvgToPng(CANONICAL_FAVICON_SVG, 32);
  const icon48 = renderSvgToPng(CANONICAL_FAVICON_SVG, 48);
  const faviconIco = buildIcoFromPngs([
    { size: 16, png: icon16 },
    { size: 32, png: icon32 },
    { size: 48, png: icon48 },
  ]);
  const faviconPng = renderSvgToPng(CANONICAL_FAVICON_SVG, 64);
  const appleTouchIcon = renderSvgToPng(APPLE_TOUCH_ICON_SVG, 180);
  const icon192 = renderSvgToPng(CANONICAL_FAVICON_SVG, 192);
  const icon512 = renderSvgToPng(CANONICAL_FAVICON_SVG, 512);
  const ogImagePng = renderSvgToPng(OG_IMAGE_SVG, 1200);

  const outputs: Array<{ relPath: string; data: Buffer | string }> = [
    { relPath: 'favicon.svg', data: CANONICAL_FAVICON_SVG },
    { relPath: 'favicon.ico', data: faviconIco },
    { relPath: 'favicon.png', data: faviconPng },
    { relPath: 'apple-touch-icon.png', data: appleTouchIcon },
    { relPath: 'icon-192.png', data: icon192 },
    { relPath: 'icon-512.png', data: icon512 },
    { relPath: path.join('assets', 'images', 'logo-icon.png'), data: icon512 },
    { relPath: path.join('assets', 'images', 'og-image.png'), data: ogImagePng },
  ];

  for (const targetRoot of [DIST_DIR, PUBLIC_DIR]) {
    if (!fs.existsSync(targetRoot)) continue;
    for (const item of outputs) {
      const fullPath = path.join(targetRoot, item.relPath);
      fs.mkdirSync(path.dirname(fullPath), { recursive: true });
      if (typeof item.data === 'string') {
        fs.writeFileSync(fullPath, item.data, 'utf-8');
      } else {
        fs.writeFileSync(fullPath, item.data);
      }
    }
  }
}

async function prerender() {
  console.log('🚀 Starting OmniMetrics Hub Static Pre-Rendering (SSG)...');

  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(
      `Template index.html not found at ${TEMPLATE_PATH}. Please run "vite build" first.`
    );
  }

  const rawTemplate = fs.readFileSync(TEMPLATE_PATH, 'utf-8');

  // Clean the base template of any prior head SEO tags to ensure exactly 1 canonical & 1 description per page
  const cleanTemplate = rawTemplate
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace(/<meta\s+[^>]*name=["']description["'][^>]*>/gi, '')
    .replace(/<meta\s+[^>]*name=["']keywords["'][^>]*>/gi, '')
    .replace(/<meta\s+[^>]*property=["']og:[^"']*["'][^>]*>/gi, '')
    .replace(/<meta\s+[^>]*name=["']twitter:[^"']*["'][^>]*>/gi, '')
    .replace(/<script\s+[^>]*id=["']json-ld-structured-data["'][^>]*>[\s\S]*?<\/script>/gi, '');

  const routes = getAllStaticRoutes();
  console.log(`📄 Found ${routes.length} static routes to pre-render.`);

  let renderedCount = 0;

  for (const route of routes) {
    const meta = getRouteMetadata(route);
    const canonicalUrl = getAbsoluteUrl(meta.canonicalPath);

    // 1. Render App to static HTML string and strip any SSR-hoisted preload links from body
    const rawAppHtml = renderToString(
      React.createElement(
        MemoryRouter,
        { initialEntries: [route] },
        React.createElement(App)
      )
    );
    const appHtml = rawAppHtml.replace(/<link\s+[^>]*rel=["']preload["'][^>]*\/?>/gi, '');
    const protectedAppHtml = appHtml.replace(/<a\b[^>]*href=["']mailto:[^"']*["'][^>]*>[\s\S]*?<\/a>/gi, (m) => `<!--email_off-->${m}<!--/email_off-->`);

    // 2. Prepare structured data
    const schemaData =
      meta.schemaData || {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            name: 'OmniMetrics Hub',
            url: `${SITE_URL}/`,
            description:
              'High-precision financial, e-commerce, freelance, and marketing calculators for founders and creators.',
          },
          {
            '@type': 'Organization',
            name: 'OmniMetrics Hub',
            url: `${SITE_URL}/`,
            logo: SITE_CONFIG.logoUrl,
            contactPoint: {
              '@type': 'ContactPoint',
              email: SITE_CONFIG.contactEmail,
              contactType: 'Customer Support',
            },
          },
        ],
      };

    // 3. Build head elements (strictly 1 title, 1 canonical, 1 description, HTML5 void elements without />)
    const headMetaTags = `
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeAttr(meta.description)}">
    <link rel="canonical" href="${canonicalUrl}">${route === '/404' ? '\n    <meta name="robots" content="noindex, follow">' : ''}
    <!-- OpenGraph Tags -->
    <meta property="og:site_name" content="OmniMetrics Hub">
    <meta property="og:title" content="${escapeAttr(meta.title)}">
    <meta property="og:description" content="${escapeAttr(meta.description)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:type" content="${meta.ogType || 'website'}">
    <meta property="og:image" content="${meta.ogImage || SITE_CONFIG.defaultOgImage}">
    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeAttr(meta.title)}">
    <meta name="twitter:description" content="${escapeAttr(meta.description)}">
    <meta name="twitter:image" content="${meta.ogImage || SITE_CONFIG.defaultOgImage}">
    <!-- Schema.org JSON-LD -->
    <script type="application/ld+json" id="json-ld-structured-data">${JSON.stringify(schemaData)}</script>
`;

    // 4. Inject metadata & rendered app into pristine clean template
    let html = cleanTemplate;

    // Inject head tags before </head>
    html = html.replace('</head>', `${headMetaTags}</head>`);

    // Inject prerendered React HTML into root div
    html = html.replace(
      /<div id=["']root["']>[\s\S]*?<\/div>/,
      `<div id="root">${protectedAppHtml}</div>`
    );

    // 5. Determine target file path
    let outFilePath: string;
    if (route === '/') {
      outFilePath = path.join(DIST_DIR, 'index.html');
    } else if (route === '/404') {
      outFilePath = path.join(DIST_DIR, '404.html');
    } else {
      const routePath = route.startsWith('/') ? route.slice(1) : route;
      const targetDir = path.join(DIST_DIR, routePath);
      fs.mkdirSync(targetDir, { recursive: true });
      outFilePath = path.join(targetDir, 'index.html');
    }

    fs.writeFileSync(outFilePath, html, 'utf-8');
    renderedCount++;
  }

  // 6. Generate dynamic sitemap.xml in dist/ and public/ containing ONLY canonical URLs with trailing slashes
  const indexableRoutes = routes.filter((r) => {
    if (r === '/404' || r === '/tools' || r === '/guides') return false;
    // Exclude secondary prefix variants from sitemap (they have canonical links to /tools/ and /blog/)
    if (r.startsWith('/calculators/')) return false;
    if (r.startsWith('/calculator/')) return false;
    if (r.startsWith('/guides/')) return false;
    if (r.startsWith('/articles/')) return false;
    // Exclude legacy alias routes from sitemap
    if (r.startsWith('/tools/')) {
      const slug = r.split('/')[2];
      if (TOOL_ALIAS_MAP[slug]) return false;
    }
    if (r.startsWith('/blog/')) {
      const slug = r.split('/')[2];
      if (ARTICLE_ALIAS_MAP[slug]) return false;
    }
    return true;
  });
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexableRoutes
  .map((r) => {
    const loc = getAbsoluteUrl(r);
    const priority = r === '/' ? '1.0' : r.startsWith('/tools/') ? '0.9' : r.startsWith('/blog/') ? '0.8' : '0.6';
    const changefreq = r === '/' || r === '/calculators' || r === '/blog' ? 'weekly' : 'monthly';
    const lastmod = r.startsWith('/blog/') || r === '/calculators' || r === '/about' || r === '/blog'
      ? '\n    <lastmod>2026-12-21</lastmod>'
      : '';
    return `  <url>
    <loc>${loc}</loc>${lastmod}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
  const sitemapContent = sitemapXml.trim() + '\n';
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapContent, 'utf-8');
  const publicSitemapPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(publicSitemapPath, sitemapContent, 'utf-8');

  // 7. Generate dynamic robots.txt in dist/ referencing active SITE_URL
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${getAbsoluteUrl('/sitemap.xml')}
`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  // 8. Generate canonical favicon & brand icon files from the new logo mark into dist/ and public/
  generateBrandFaviconAssets();

  console.log(`✅ Successfully pre-rendered ${renderedCount} pages into dist/`);
  console.log(`✅ Synchronized dist/sitemap.xml & public/sitemap.xml (${indexableRoutes.length} live canonical URLs) with ${SITE_URL}`);
  console.log(`✅ Generated root favicon set (favicon.ico, favicon.svg, favicon.png, apple-touch-icon.png, icon-192.png, icon-512.png) & og-image.png`);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

prerender().catch((err) => {
  console.error('❌ Prerendering failed:', err);
  process.exit(1);
});
