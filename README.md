# Website da Igreja Evangélica de Bela Vista (IEBV)

Site institucional em **Angular 22** com SSR e pré-renderização: cada página é gerada em HTML estático, o que é bom para SEO e para a velocidade. A identidade visual segue o logótipo oficial (navy `#062B48`) e o kit de marca em `../../imagens/logo e variacoes/brand-assets/`.

## Executar localmente

Requer Node.js ≥ 22 (neste computador: `~/.nvm/versions/node/v26.15.1`).

```bash
npm install
npm start            # desenvolvimento → http://localhost:4200
npm test -- --watch=false
npm run build        # produção → dist/iebv-site (pré-renderiza 10 páginas)
```

Para servir a build de produção (SSR):

```bash
NG_ALLOWED_HOSTS=localhost PORT=4000 npm run serve:ssr:iebv-site
```

> **Produção:** o Angular rejeita pedidos de domínios não autorizados (proteção SSRF). Defina `NG_ALLOWED_HOSTS` com o domínio público (ex.: `NG_ALLOWED_HOSTS=www.exemplo.ao`) ou preencha `security.allowedHosts` em `angular.json`.

## Estrutura

```text
src/
├── index.html                  meta tags, Open Graph, favicon, JSON-LD (schema.org Church)
├── styles.css                  sistema visual editorial: cores (navy #062B48 + creme), tipografia,
│                               botões, cartões, grelhas
└── app/
    ├── core/
    │   ├── data/               ← TODO O CONTEÚDO EDITÁVEL
    │   │   ├── church.ts       nome, localidade, telefones, email, redes, mapa, siteUrl
    │   │   ├── schedule.ts     cultos e programação
    │   │   ├── ministries.ts   ministérios e departamentos
    │   │   ├── events.ts       notícias e eventos
    │   │   ├── gallery.ts      fotografias da galeria
    │   │   ├── images.ts       catálogo de imagens (WebP)
    │   │   └── navigation.ts   menu
    │   ├── models/             tipos TypeScript do conteúdo
    │   └── services/seo.service.ts   título, description, OG e canonical por página
    ├── layout/                 header (menu em ecrã inteiro com <dialog>) e footer
    ├── shared/
    │   ├── components/         icon, responsive-image, section-heading, pending-badge, event-card,
    │   │                       drip (divisória ondulada entre secções)
    │   └── directives/reveal.ts   animação subtil ao entrar no ecrã
    └── pages/
        ├── home/               página inicial e as suas secções (hero, about, faith,
        │                       schedule, ministries, news, gallery, contact)
        ├── event-detail/       /eventos/:slug
        ├── ministry-detail/    /ministerios/:slug
        └── not-found/          404
public/
├── brand/                      logótipos SVG (navy, branco, compacto) + imagem de partilha
├── images/                     imagens otimizadas em WebP (várias larguras)
├── pwa/, favicon.*, apple-touch-icon.png, site.webmanifest, robots.txt
```

## Design

Estilo editorial: títulos condensados em maiúsculas (Anton), frases manuscritas sobrepostas (Caveat Brush), rótulos em monoespaçada (IBM Plex Mono) e texto corrido em Inter. As fontes são servidas localmente através dos pacotes `@fontsource` (ver `styles` em `angular.json`), sem pedidos a serviços externos.

## Como actualizar o conteúdo

Edite apenas os ficheiros em `src/app/core/data/`.

- **Informação por confirmar:** os itens com `pending: true` ou com valor `null` aparecem no site com a marca amarela "A confirmar". Depois de preencher a informação, mude `pending` para `false`.
- **Novo evento:** acrescente um objeto a `EVENTS` (o mais recente primeiro). A página `/eventos/<slug>` é criada e pré-renderizada automaticamente.
- **Novas imagens:** gere variantes WebP com o nome `public/images/<nome>-<largura>.webp`, registe-as em `images.ts` e use-as em `gallery.ts` ou `events.ts`.
- **Domínio público:** preencha `siteUrl` em `church.ts`. Isso ativa o canonical e o `og:url`. Acrescente também o sitemap em `public/robots.txt`.
