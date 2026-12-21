import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { CHURCH } from './core/data/church';
import { EVENTS, shortDate } from './core/data/events';
import { MINISTRIES } from './core/data/ministries';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('cria a aplicação', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('mostra o logótipo, o nome e a navegação principal no cabeçalho', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('header img')?.getAttribute('src')).toBe('/brand/logo-compact.svg');
    expect(el.querySelector('header')?.textContent).toContain('Igreja Evangélica');
    expect(el.querySelectorAll('.desktop-nav a').length).toBe(5);
    expect(el.querySelector('footer')?.textContent).toContain(CHURCH.name);
  });
});

describe('Menu móvel', () => {
  it('abre e fecha com o botão e actualiza aria-expanded', async () => {
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector<HTMLButtonElement>('.menu-toggle')!;
    const panel = el.querySelector('#mobile-menu')!;

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(panel.hasAttribute('inert')).toBe(true);

    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(panel.classList).toContain('is-open');
    expect(panel.hasAttribute('inert')).toBe(false);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
});

describe('Dados de conteúdo', () => {
  it('tem slugs únicos', () => {
    const slugs = [...EVENTS, ...MINISTRIES].map((x) => x.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('formata datas sem depender do fuso horário', () => {
    expect(shortDate('2026-12-24')).toEqual({ day: '24', month: 'Dez' });
  });
});
