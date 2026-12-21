import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHURCH, telHref } from '../../core/data/church';
import { CTA_LINK, NAV_LINKS } from '../../core/data/navigation';
import { Drip } from '../../shared/components/drip/drip';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Drip],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly church = CHURCH;
  protected readonly links = [...NAV_LINKS, { ...CTA_LINK, label: 'Contactos' }];
  protected readonly tel = telHref;
  protected readonly year = new Date().getFullYear();
}
