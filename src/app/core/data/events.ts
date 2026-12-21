import { ChurchEvent } from '../models/content.models';
import { CHURCH } from './church';
import { IMAGES } from './images';

/** Notícias e eventos — conteúdo retirado dos cartazes oficiais. Mais recentes primeiro. */
export const EVENTS: ChurchEvent[] = [
  {
    slug: 'festival-especial-de-natal-2026',
    title: 'Festival Especial de Natal',
    category: 'Culto especial',
    startDate: '2026-12-24',
    dateLabel: '24 de Dezembro de 2026',
    time: '18:00',
    place: CHURCH.name,
    summary: 'Festival especial de Natal na Igreja Evangélica de Bela Vista, na véspera de Natal.',
    body: [
      'A IEBV convida membros, famílias e visitantes para o Festival Especial de Natal, no dia 24 de Dezembro, às 18:00.',
    ],
    image: IMAGES.christmasPoster,
  },
  {
    slug: 'feira-de-saude-2026',
    title: 'Feira de Saúde — Consultas Grátis',
    category: 'Acção comunitária',
    startDate: '2026-12-19',
    dateLabel: 'Sábado, 19 de Dezembro de 2026',
    time: '08h (pontual)',
    place: 'Campo Fut Bela Vista, Paragem do Alfaiate',
    summary: 'Consultas gratuitas para a comunidade, alusivas ao 15.º aniversário, em parceria com a UIEA.',
    body: [
      'Alusiva ao 15.º aniversário, a Feira de Saúde foi promovida pela IEBV em parceria com a União de Igrejas Evangélicas de Angola (UIEA), com consultas gratuitas abertas a toda a comunidade.',
    ],
    highlights: [
      { title: 'Consultas', items: ['Medicina Geral', 'Pediatria', 'Psicologia', 'Estomatologia'] },
      { title: 'Rastreios', items: ['Rastreio básico de saúde', 'Medição da pressão arterial', 'Teste de glicemia'] },
    ],
    contacts: ['+244 923 337 263', '+244 928 870 186'],
    image: IMAGES.healthFairPoster,
  },
  {
    slug: '15-aniversario',
    title: '15.º Aniversário da IEBV',
    category: 'Celebração',
    startDate: '2026-12-15',
    endDate: '2026-12-20',
    dateLabel: '15 a 20 de Dezembro de 2026',
    place: `${CHURCH.name}, Benfica`,
    summary: `“${CHURCH.anniversary.theme}” (${CHURCH.anniversary.reference}) — uma semana de celebração dos 15 anos da igreja.`,
    body: [
      `De 15 a 20 de Dezembro, a Igreja Evangélica de Bela Vista celebrou o seu 15.º aniversário sob o tema “${CHURCH.anniversary.theme}” (${CHURCH.anniversary.reference}).`,
      `Lema: “${CHURCH.anniversary.motto}”.`,
    ],
    image: IMAGES.anniversaryPoster,
  },
];

export const findEvent = (slug: string) => EVENTS.find((e) => e.slug === slug);

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
/** Dia e mês abreviado a partir de AAAA-MM-DD, sem depender do fuso horário. */
export const shortDate = (iso: string) => {
  const [, m, d] = iso.split('-').map(Number);
  return { day: String(d).padStart(2, '0'), month: MONTHS[m - 1] };
};
