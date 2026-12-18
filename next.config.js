/** Origins the /demo page may open connections to (voice WebSocket). */
export const DEMO_CONNECT_ORIGINS = ['wss://api.x.ai']

export function permissionsPolicy({ microphone = false } = {}) {
  return `camera=(), microphone=${microphone ? '(self)' : '()'}, geolocation=()`
}

// Defense in depth. No external scripts, images, fonts or XHR on normal
// pages. connect-src can be widened per route (see the /demo rule below).
export function contentSecurityPolicy({ connect = [] } = {}) {
  return [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    // Hero background video is self-hosted in /public. Being explicit
    // documents that no third-party media (e.g. hotlinked stock footage)
    // is permitted.
    "media-src 'self'",
    "font-src 'self'",
    ["connect-src 'self'", ...connect].join(' '),
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ')
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async redirects() {
    return [
      // /contact never had its own page; the contact form is the #contact section on the home page.
      {
        source: '/contact',
        destination: '/#contact',
        permanent: true,
      },
    ]
  },

  async headers() {
    return [
      // Security headers on all routes
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: permissionsPolicy() },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          // Defense-in-depth. No external scripts/images/fonts/XHR —
          // fonts via next/font, images local/data. Next.js App Router
          // injects many inline <script> tags for Flight/RSC hydration;
          // script-src must allow 'unsafe-inline' or the page renders
          // blank (CSP blocks boot). style-src needs 'unsafe-inline'
          // for React style="" attributes (e.g. animationDelay).
          // Stronger nonce-based CSP can replace this later via middleware.
          { key: 'Content-Security-Policy', value: contentSecurityPolicy() },
        ],
      },
      // The live voice demo is the one page that needs the microphone and a
      // WebSocket to xAI's realtime voice API. Next.js lets a later rule
      // override the same header key, so only /demo gets these two openings;
      // every other page keeps the microphone off and connect-src at 'self'.
      // lib/__tests__/security-headers.test.ts fails if the demo client
      // starts talking to an origin this list does not allow.
      {
        source: '/demo',
        headers: [
          { key: 'Permissions-Policy', value: permissionsPolicy({ microphone: true }) },
          {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy({ connect: DEMO_CONNECT_ORIGINS }),
          },
        ],
      },
      // Live voice demo (/demo) requires browser microphone capture and
      // direct WebSocket to xAI Realtime (wss://api.x.ai) using ephemeral tokens.
      // Scoped strictly to /demo so all other routes keep microphone=() and connect-src 'self'.
      {
        source: '/demo',
        headers: [
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data:",
              "media-src 'self' blob:",
              "font-src 'self'",
              "connect-src 'self' wss://api.x.ai",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
            ].join('; '),
          },
        ],
      },
      // CORS: restrict API routes to same origin (no wildcard)
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nyclaw.io',
          },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
        ],
      },
    ]
  },
}

export default nextConfig
