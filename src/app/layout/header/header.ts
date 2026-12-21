import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CHURCH } from '../../core/data/church';
import { CTA_LINK, NAV_LINKS } from '../../core/data/navigation';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Icon],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: { '(document:keydown.escape)': 'close()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly church = CHURCH;
  protected readonly links = NAV_LINKS;
  protected readonly cta = CTA_LINK;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly active = signal<string | null>(null);

  private spy?: IntersectionObserver;

  constructor() {
    const router = inject(Router);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      this.watchSections();

      const sub = router.events
        .pipe(filter((e) => e instanceof NavigationEnd))
        .subscribe(() => {
          this.close();
          setTimeout(() => this.watchSections());
        });

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        sub.unsubscribe();
        this.spy?.disconnect();
      });
    });
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(): void {
    this.open.set(false);
  }

  /** Realça no menu a secção que está a ser lida (só na página inicial). */
  private watchSections(): void {
    this.spy?.disconnect();
    this.active.set(null);
    const sections = ['inicio', ...this.links.map((l) => l.id), this.cta.id]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    this.spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.active.set(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => this.spy!.observe(s));
  }
}
