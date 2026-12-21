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
    const logo = el.querySelector('header img');
    expect(logo?.getAttribute('src')).toBe('/brand/logo-compact.svg');
    expect(logo?.getAttribute('alt')).toContain(CHURCH.name);
    expect(el.querySelectorAll('#site-menu nav a').length).toBe(6);
    expect(el.querySelector('footer')?.textContent).toContain(CHURCH.name);
  });
});

describe('Menu', () => {
  // O jsdom não implementa <dialog>.showModal(); os browsers sim.
  beforeAll(() => {
    const proto = HTMLDialogElement.prototype;
    if (!proto.showModal) {
      proto.showModal = function (this: HTMLDialogElement) { this.setAttribute('open', ''); };
      proto.close = function (this: HTMLDialogElement) {
        this.removeAttribute('open');
        this.dispatchEvent(new Event('close'));
      };
    }
  });

  it('abre e fecha o menu em ecrã inteiro e actualiza aria-expanded', async () => {
    await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector<HTMLButtonElement>('.menu-toggle')!;
    const dialog = el.querySelector<HTMLDialogElement>('#site-menu')!;

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(dialog.open).toBe(false);

    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(dialog.open).toBe(true);

    el.querySelector<HTMLButtonElement>('#site-menu .close')!.click();
    await fixture.whenStable();
    expect(dialog.open).toBe(false);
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
