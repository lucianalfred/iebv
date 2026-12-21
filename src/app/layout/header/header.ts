import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CHURCH, telHref } from '../../core/data/church';
import { CTA_LINK, NAV_LINKS } from '../../core/data/navigation';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Icon],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly church = CHURCH;
  protected readonly tel = telHref;
  protected readonly links = [...NAV_LINKS, { ...CTA_LINK, label: 'Contactos' }];
  protected readonly cta = CTA_LINK;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);

  private readonly menu = viewChild.required<ElementRef<HTMLDialogElement>>('menu');

  constructor() {
    const router = inject(Router);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      const sub = router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.close());
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        sub.unsubscribe();
      });
    });
  }

  protected toggle(): void {
    if (this.open()) {
      this.close();
    } else {
      this.menu().nativeElement.showModal();
      this.open.set(true);
    }
  }

  protected close(): void {
    const dialog = this.menu().nativeElement;
    if (dialog.open) dialog.close();
    this.open.set(false);
  }
}
