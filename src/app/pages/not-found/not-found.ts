import { ChangeDetectionStrategy, Component, inject, input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { Icon } from '../../shared/components/icon/icon';

/** Página 404 — também usada pelas páginas de detalhe quando o slug não existe. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Icon],
  template: `
    <section class="section">
      <div class="container wrap">
        <p class="eyebrow">Erro 404</p>
        <h1>{{ heading() }}</h1>
        <p class="lead">O endereço pode ter mudado ou já não estar disponível.</p>
        <a routerLink="/" class="btn btn--primary"><app-icon name="arrow-left" [size]="18" /> Voltar ao início</a>
      </div>
    </section>
  `,
  styles: `.wrap { max-width: 40rem; text-align: center; } .eyebrow::before { display: none; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound implements OnInit {
  readonly heading = input('Página não encontrada');
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set({ title: this.heading(), description: 'A página que procura não foi encontrada.', path: '/404' });
  }
}
