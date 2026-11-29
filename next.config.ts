import type { NextConfig } from "next";
import { zonePages } from "./src/lib/zonePages";

// 'unsafe-inline' en script-src (no hashes): el App Router de Next.js emite
// sus propios <script> inline sin `src` en cada respuesta para hidratar los
// Server Components en streaming (los payloads de RSC vía self.__next_f.push),
// con contenido distinto en cada página e incluso en cada build. Un
// allowlist de hashes fijos (como el que había aquí antes, calculado solo
// para los scripts de Analytics.tsx) no puede cubrirlos: el navegador bloquea
// esos scripts de Next y la hidratación de React no llega a completarse en
// ninguna página, dejando inertes todos los componentes interactivos del
// sitio (el asistente de solicitud, el desplegable de servicios del header,
// el formulario de presupuesto...). Cubrir esto correctamente requeriría un
// nonce por petición vía middleware, lo que a su vez obliga a renderizado
// dinámico en todas las páginas (hoy estáticas). Se prioriza que el sitio
// funcione.
// En `next dev` el bundle de cliente usa eval() para los source maps rápidos
// (devtool eval-source-map de webpack); sin 'unsafe-eval' el navegador bloquea
// esa ejecución y la hidratación de React no llega a completarse en ninguna
// página (mismo síntoma que describe el comentario de más abajo: todos los
// componentes interactivos quedan inertes). `next build`/`next start` no usan
// eval(), así que esto se limita a desarrollo y no afecta a producción.
const scriptSrcDev = process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'";

// @vercel/analytics solo carga este script externo (y le manda sus eventos)
// en `next dev`; en producción usa una ruta del mismo origen (/_vercel/insights/*)
// ya cubierta por 'self', así que esto no hace falta y no se añade ahí.
const analyticsDevSrc = process.env.NODE_ENV === "production" ? "" : " https://va.vercel-scripts.com";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${scriptSrcDev} https://www.googletagmanager.com https://connect.facebook.net https://challenges.cloudflare.com${analyticsDevSrc}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  `connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com${analyticsDevSrc}`,
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Sin la optimización de Vercel: agotaba la cuota gratis de transformaciones
  // (5.000/mes) y, al pasarla, las fotos salen rotas. Las de public/images ya
  // están comprimidas (JPEG progresivo, máx. 1600 px).
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  // Las páginas por municipio (/electricista-*) se han retirado en favor del
  // hub único /zonas-de-servicio: se redirigen en vez de dar 404 para no
  // romper enlaces ya indexados o compartidos.
  async redirects() {
    return [
      // Los municipios que han recuperado página propia redirigen a ella, no al hub.
      // Cruces es un barrio de Barakaldo, así que va a la página de Barakaldo.
      ...[
        ...zonePages.map((z) => ({ slug: z.slug, destination: `/zonas-de-servicio/${z.slug}` })),
        { slug: "barakaldo", destination: "/zonas-de-servicio/barakaldo" },
        { slug: "cruces", destination: "/zonas-de-servicio/barakaldo" },
      ].flatMap(({ slug, destination }) => [
        { source: `/electricista-${slug}`, destination, permanent: true },
        { source: `/electricista-${slug}/:service`, destination, permanent: true },
      ]),
      {
        source: "/electricista-:slug/:service",
        destination: "/zonas-de-servicio",
        permanent: true,
      },
      {
        source: "/electricista-:slug",
        destination: "/zonas-de-servicio",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
