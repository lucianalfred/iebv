import { SocialLink } from '../models/content.models';

/**
 * Dados institucionais da IEBV.
 * Fonte: cartazes oficiais (Natal 2026, 15.º Aniversário, Feira de Saúde) e logótipo.
 * Campos `null` / listas vazias = informação ainda não fornecida pela igreja.
 */
export const CHURCH = {
  name: 'Igreja Evangélica de Bela Vista',
  shortName: 'IEBV',
  denomination: 'União de Igrejas Evangélicas de Angola (UIEA)',
  locality: 'Bela Vista, Benfica',
  country: 'Angola',
  /** Contactos divulgados no cartaz da Feira de Saúde (Dez. 2026) — confirmar se são os contactos gerais. */
  phones: ['+244 923 337 263', '+244 928 870 186'],
  email: null as string | null,
  socials: [] as SocialLink[],
  /** Horário de atendimento da secretaria (por fornecer). */
  officeHours: null as string | null,
  /** Endereço completo (por fornecer). Até lá é usada a localidade. */
  address: null as string | null,
  mapQuery: 'Igreja Evangélica de Bela Vista, Benfica, Angola',
  /** URL pública do site (ex.: https://www.exemplo.ao). Necessário para canonical, og:url e sitemap. */
  siteUrl: '',
  anniversary: {
    edition: 15,
    theme: 'Importa que Ele cresça e eu diminua',
    reference: 'João 3:30',
    motto: '15 Anos diminuindo para que Cristo cresça na Bela Vista',
  },
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CHURCH.mapQuery)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(CHURCH.mapQuery)}&z=15&output=embed`;
