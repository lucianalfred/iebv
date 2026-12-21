import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHURCH } from '../../../../core/data/church';
import { IMAGES } from '../../../../core/data/images';
import { Icon } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';
import { PendingBadge } from '../../../../shared/components/pending-badge/pending-badge';
import { ResponsiveImage } from '../../../../shared/components/responsive-image/responsive-image';
import { Reveal } from '../../../../shared/directives/reveal';

interface Pillar {
  title: string;
  /** null = texto oficial ainda não fornecido. */
  text: string | null;
  placeholder: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink, Icon, PendingBadge, ResponsiveImage, Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly church = CHURCH;
  protected readonly image = IMAGES.anniversaryHighlight;

  /** Pilares da vida da igreja, mostrados na grelha de ícones. */
  protected readonly marks: { icon: IconName; label: string }[] = [
    { icon: 'book-open', label: 'Palavra' },
    { icon: 'heart', label: 'Oração' },
    { icon: 'users', label: 'Comunhão' },
    { icon: 'music', label: 'Louvor' },
    { icon: 'stethoscope', label: 'Serviço' },
  ];

  /** Preencher com os textos oficiais aprovados pela liderança. */
  protected readonly pillars: Pillar[] = [
    { title: 'Missão', text: null, placeholder: 'A declaração de missão da igreja' },
    { title: 'Visão', text: null, placeholder: 'A declaração de visão da igreja' },
    { title: 'Valores', text: null, placeholder: 'Os valores cristãos da igreja' },
  ];
}
