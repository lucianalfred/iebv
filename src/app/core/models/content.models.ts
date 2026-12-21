import { IconName } from '../../shared/components/icon/icons';

/** Imagem com variantes WebP em `/images/<base>-<largura>.webp`. */
export interface ResponsiveImage {
  base: string;
  widths: number[];
  /** Dimensões intrínsecas da maior variante (evita layout shift). */
  width: number;
  height: number;
  alt: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface ScheduleItem {
  title: string;
  day: string | null;
  time: string | null;
  description?: string;
  icon: IconName;
  /** true = conteúdo de exemplo à espera de confirmação oficial. */
  pending: boolean;
}

export interface Ministry {
  slug: string;
  name: string;
  summary: string;
  details: string[];
  icon: IconName;
  pending: boolean;
  relatedEvents?: string[];
}

export interface ChurchEvent {
  slug: string;
  title: string;
  category: string;
  /** ISO (AAAA-MM-DD) da data de início. */
  startDate: string;
  endDate?: string;
  /** Data apresentada ao utilizador, tal como divulgada. */
  dateLabel: string;
  time?: string;
  place: string;
  summary: string;
  body: string[];
  highlights?: { title: string; items: string[] }[];
  contacts?: string[];
  image: ResponsiveImage;
}

export type GalleryCategory = 'templo' | 'eventos' | 'comunidade';

export interface GalleryItem {
  image: ResponsiveImage;
  caption: string;
  category: GalleryCategory;
}
