import { ResponsiveImage } from '../models/content.models';

/** Imagens autênticas da IEBV (geradas a partir de /IEBV/imagens). */
export const IMAGES = {
  banner: {
    base: 'banner-jesus', widths: [720], width: 720, height: 277,
    alt: 'Interior do templo com a palavra “Jesus” e a referência Actos dos Apóstolos 17:24',
  },
  anniversaryHighlight: {
    base: 'aniversario-15-destaque', widths: [640, 1092], width: 1092, height: 590,
    alt: 'Cruz iluminada com o tema do 15.º aniversário: “Importa que Ele cresça e eu diminua”',
  },
  anniversaryPoster: {
    base: 'aniversario-15-cartaz', widths: [480, 800, 1092], width: 1092, height: 1440,
    alt: 'Cartaz do 15.º Aniversário da IEBV, de 15 a 20 de Dezembro, João 3:30',
  },
  christmasPoster: {
    base: 'natal-2026-cartaz', widths: [480, 800, 1200], width: 1200, height: 1600,
    alt: 'Cartaz do Festival Especial de Natal, 24 de Dezembro às 18:00',
  },
  healthFairPoster: {
    base: 'feira-saude-cartaz', widths: [480, 864], width: 864, height: 1152,
    alt: 'Cartaz da Feira de Saúde com consultas grátis, sábado 19 de Dezembro às 08h',
  },
  healthFair1: {
    base: 'feira-saude-foto-1', widths: [286], width: 286, height: 395,
    alt: 'Profissional de saúde a examinar uma criança ao colo da mãe',
  },
  healthFair2: {
    base: 'feira-saude-foto-2', widths: [286], width: 286, height: 395,
    alt: 'Medição da pressão arterial durante uma acção de saúde comunitária',
  },
  healthFair3: {
    base: 'feira-saude-foto-3', widths: [275], width: 275, height: 395,
    alt: 'Médica sorridente com estetoscópio durante a acção de saúde',
  },
} satisfies Record<string, ResponsiveImage>;
