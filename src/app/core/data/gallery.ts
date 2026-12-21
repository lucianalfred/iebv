import { GalleryCategory, GalleryItem } from '../models/content.models';
import { IMAGES } from './images';

export const GALLERY_FILTERS: { id: GalleryCategory | 'todas'; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'templo', label: 'Templo e cultos' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'comunidade', label: 'Acção comunitária' },
];

/** Adicionar aqui novas fotografias (colocar os ficheiros WebP em public/images). */
export const GALLERY: GalleryItem[] = [
  { image: IMAGES.banner, caption: 'O templo — “Jesus”, Actos 17:24', category: 'templo' },
  { image: IMAGES.anniversaryPoster, caption: '15.º Aniversário — João 3:30', category: 'eventos' },
  { image: IMAGES.christmasPoster, caption: 'Festival Especial de Natal 2026', category: 'eventos' },
  { image: IMAGES.healthFair1, caption: 'Imagem do cartaz da Feira de Saúde', category: 'comunidade' },
  { image: IMAGES.healthFair2, caption: 'Imagem do cartaz da Feira de Saúde', category: 'comunidade' },
  { image: IMAGES.healthFair3, caption: 'Imagem do cartaz da Feira de Saúde', category: 'comunidade' },
  { image: IMAGES.healthFairPoster, caption: 'Feira de Saúde — Consultas grátis', category: 'comunidade' },
];
