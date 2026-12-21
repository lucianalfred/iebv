import { ScheduleItem } from '../models/content.models';

/**
 * Programação semanal — fornecida pela igreja ("Confira a nossa programação").
 * Para alterar, edite dia/hora aqui. `description` é opcional.
 */
export const SCHEDULE: ScheduleItem[] = [
  { title: 'Culto de Edificação', day: 'Terça-feira', time: '19h00', icon: 'book-open', pending: false },
  { title: 'Culto de Mulheres', day: 'Quarta-feira', time: '08h00', icon: 'heart', pending: false },
  { title: 'Células de Oração', day: 'Quinta-feira', time: '19h00', icon: 'users', pending: false },
  { title: 'Culto de Oração', day: 'Sexta-feira', time: '19h00', icon: 'heart', pending: false },
  { title: 'Culto Jovem', day: 'Sábado', time: '15h00', icon: 'music', pending: false },
  {
    title: 'Culto Dominical',
    day: 'Domingo',
    time: '09h00',
    description: 'Ação de Graças.',
    icon: 'cross',
    pending: false,
  },
];
