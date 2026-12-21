import { Ministry } from '../models/content.models';

/**
 * Ministérios e departamentos.
 * Apenas a Acção Social tem base documental (Feira de Saúde, Dez. 2026).
 * Os restantes são espaços reservados (`pending: true`) a confirmar pela liderança.
 */
export const MINISTRIES: Ministry[] = [
  {
    slug: 'accao-social',
    name: 'Acção Social e Saúde',
    summary: 'Serviço à comunidade da Bela Vista, como a Feira de Saúde com consultas gratuitas.',
    details: [
      'No âmbito do 15.º aniversário, a IEBV promoveu, em parceria com a União de Igrejas Evangélicas de Angola, uma Feira de Saúde aberta à comunidade, com consultas gratuitas de Medicina Geral, Pediatria, Psicologia e Estomatologia.',
      'A acção incluiu ainda rastreio básico de saúde, medição da pressão arterial e teste de glicemia.',
    ],
    icon: 'stethoscope',
    pending: false,
    relatedEvents: ['feira-de-saude-2026'],
  },
  {
    slug: 'louvor',
    name: 'Louvor e Adoração',
    summary: 'Espaço reservado à apresentação do ministério de louvor.',
    details: ['Conteúdo a fornecer pela igreja: responsáveis, ensaios, actividades e como participar.'],
    icon: 'music',
    pending: true,
  },
  {
    slug: 'juventude',
    name: 'Juventude',
    summary: 'Espaço reservado à apresentação do ministério de jovens.',
    details: ['Conteúdo a fornecer pela igreja: responsáveis, encontros, actividades e como participar.'],
    icon: 'users',
    pending: true,
  },
  {
    slug: 'mulheres',
    name: 'Mulheres',
    summary: 'Espaço reservado à apresentação do departamento de mulheres.',
    details: ['Conteúdo a fornecer pela igreja: responsáveis, encontros, actividades e como participar.'],
    icon: 'heart',
    pending: true,
  },
  {
    slug: 'criancas',
    name: 'Crianças',
    summary: 'Espaço reservado à apresentação do ministério infantil.',
    details: ['Conteúdo a fornecer pela igreja: responsáveis, classes, actividades e como participar.'],
    icon: 'smile',
    pending: true,
  },
  {
    slug: 'evangelismo',
    name: 'Evangelismo e Missões',
    summary: 'Espaço reservado à apresentação do ministério de evangelismo.',
    details: ['Conteúdo a fornecer pela igreja: responsáveis, acções, actividades e como participar.'],
    icon: 'megaphone',
    pending: true,
  },
];

export const findMinistry = (slug: string) => MINISTRIES.find((m) => m.slug === slug);
