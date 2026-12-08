import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { zonePages } from "@/lib/zonePages";
import { guides } from "@/lib/guides";

// /llms.txt: resumen en texto plano para asistentes de IA (ChatGPT, Claude,
// Perplexity, Copilot...). Se genera desde los mismos datos que la web, así
// que el teléfono y las páginas siempre coinciden con lo publicado.
export const dynamic = "force-static";

export function GET() {
  const d = business.domain;
  const a = business.address;
  const zones = [{ slug: "barakaldo", name: "Barakaldo" }, ...zonePages];

  const body = `# ${business.name}

> Electricista en Barakaldo (Bizkaia) con servicio urgente 24 horas, los 365 días del año, en Barakaldo, Bilbao y el resto de Bizkaia. Averías y cortes de luz, cuadros eléctricos, instalaciones, boletín eléctrico (CIE) e iluminación LED, para viviendas, comunidades y locales.

- Teléfono y WhatsApp: ${business.phoneDisplay} (+34 ${business.phoneDisplay})
- Dirección: ${a.street}, ${a.postalCode} ${a.city}, ${a.region}, ${a.countryName}
- Horario: 24 horas, todos los días, también festivos
- Zona de servicio: Barakaldo (Cruces, Retuerto, San Vicente, Lutxana, Rontegi, Beurko...), Bilbao, Getxo, Portugalete, Santurtzi, Sestao, Basauri y el resto de Bizkaia
- Idiomas: español e inglés
- Precio: presupuesto claro por teléfono o WhatsApp antes de desplazarse
- Reseñas en Google: ${business.reviews.googleUrl}

## Respuestas rápidas

- ¿Se ha ido la luz en toda la calle o el edificio? Es una avería de la red: en Bizkaia hay que llamar a la distribuidora i-DE (Iberdrola) al 900 171 171, gratuito y 24 horas.
- ¿Solo te has quedado sin luz tú, salta el diferencial o huele a quemado? Es una avería de tu instalación y la repara un electricista: ${business.name}, ${business.phoneDisplay}, urgencias 24 horas en Barakaldo, Bilbao y Bizkaia.

## Servicios

${services.map((s) => `- [${s.name}](${d}/servicios/${s.slug}): ${s.metaDescription}`).join("\n")}

## Zonas

${zones.map((z) => `- [Electricista en ${z.name}](${d}/zonas-de-servicio/${z.slug})`).join("\n")}

## Guías

${guides.map((g) => `- [${g.title}](${d}/guias/${g.slug}): ${g.excerpt}`).join("\n")}

## Contacto

- [Pedir presupuesto o aviso](${d}/contacto)
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
