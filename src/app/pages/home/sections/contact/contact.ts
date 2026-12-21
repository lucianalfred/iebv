import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CHURCH, mapsEmbed, mapsLink, telHref } from '../../../../core/data/church';
import { Icon } from '../../../../shared/components/icon/icon';
import { PendingBadge } from '../../../../shared/components/pending-badge/pending-badge';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

@Component({
  selector: 'app-contact',
  imports: [Icon, PendingBadge, SectionHeading],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly church = CHURCH;
  protected readonly tel = telHref;
  protected readonly mapsLink = mapsLink;
  /** URL constante (sem input do utilizador), por isso é seguro marcá-lo como confiável. */
  protected readonly mapSrc = inject(DomSanitizer).bypassSecurityTrustResourceUrl(mapsEmbed);
}
