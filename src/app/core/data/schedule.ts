import { ScheduleItem } from '../models/content.models';

/**
 * Programação semanal — EXEMPLO EDITÁVEL.
 * Nenhum dia/horário foi fornecido pela igreja: preencher `day` e `time`
 * e mudar `pending` para false à medida que forem confirmados.
 */
export const SCHEDULE: ScheduleItem[] = [
  {
    title: 'Culto de Adoração',
    day: null,
    time: null,
    description: 'Momento de louvor, oração e pregação da Palavra para toda a família.',
    icon: 'cross',
    pending: true,
  },
  {
    title: 'Estudo Bíblico',
    day: null,
    time: null,
    description: 'Encontro de estudo e partilha das Escrituras.',
    icon: 'book-open',
    pending: true,
  },
  {
    title: 'Reunião de Oração',
    day: null,
    time: null,
    description: 'Tempo dedicado à intercessão pela igreja, pelas famílias e pela comunidade.',
    icon: 'heart',
    pending: true,
  },
  {
    title: 'Escola Dominical',
    day: null,
    time: null,
    description: 'Ensino bíblico organizado por classes e idades.',
    icon: 'users',
    pending: true,
  },
];
