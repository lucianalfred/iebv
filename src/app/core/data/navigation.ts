export interface NavLink {
  /** id da secção na página inicial (usado como fragmento). */
  id: string;
  label: string;
}

/** Menu principal (5 itens, como no wireframe). "Contactos" é o botão de destaque. */
export const NAV_LINKS: NavLink[] = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'cultos', label: 'Cultos' },
  { id: 'ministerios', label: 'Ministérios' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'galeria', label: 'Galeria' },
];

export const CTA_LINK: NavLink = { id: 'contactos', label: 'Visite-nos' };
