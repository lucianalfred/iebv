import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHURCH } from '../../../../core/data/church';
import { Icon } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';
import { PendingBadge } from '../../../../shared/components/pending-badge/pending-badge';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { Reveal } from '../../../../shared/directives/reveal';

interface Pillar {
  title: string;
  icon: IconName;
  /** null = texto oficial ainda não fornecido. */
  text: string | null;
  placeholder: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink, Icon, PendingBadge, SectionHeading, Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly church = CHURCH;

  /** Preencher com os textos oficiais aprovados pela liderança. */
  protected readonly pillars: Pillar[] = [
    { title: 'Missão', icon: 'target', text: null, placeholder: 'A declaração de missão da igreja' },
    { title: 'Visão', icon: 'eye', text: null, placeholder: 'A declaração de visão da igreja' },
    { title: 'Valores', icon: 'star', text: null, placeholder: 'Os valores cristãos da igreja' },
  ];
}
