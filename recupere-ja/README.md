# Recupere Já – Delegado Jorge Figueiredo

App gratuito de utilidade pública que guia o cidadão, passo a passo, na recuperação de contas invadidas ou perdidas — **Google/Gmail, Outlook/Hotmail, Conta Apple/iCloud, Facebook, Instagram e WhatsApp** — seguindo a cartilha **“Recupere Minha Conta”** (Delegado Higor Vinicius Nogueira Jorge, edição revisada em novembro de 2026).

Um único código-fonte (Expo + React Native + Expo Router) gera:

| Saída | Como |
|---|---|
| **App web em formato mobile (PWA)** — abre no navegador, instala na tela inicial e funciona offline | `npm run build:web` → pasta `dist/` |
| **Android** (Google Play) | `npx eas-cli@latest build -p android` |
| **iOS** (App Store) | `npx eas-cli@latest build -p ios` |

---

## 1. Rodar localmente

```bash
cd recupere-ja
npm install
npm run web          # abre no navegador (formato celular)
npm start            # QR code para testar no celular com o app Expo Go
```

Verificações antes de publicar:

```bash
npm run typecheck     # TypeScript
npm run lint          # ESLint (expo lint)
npm run test:content  # valida as 54 combinações de roteiro (plataforma × situação × aparelho)
```

## 2. Arquitetura

```
recupere-ja/
├── app.json                 # nome, ícones, pacote (br.com.delegadojorgefigueiredo.recupereja)
├── eas.json                 # perfis de build para as lojas
├── public/                  # PWA: manifest.json, sw.js (offline), ícones, _redirects
├── scripts/
│   ├── validar-conteudo.ts  # checa todos os roteiros (ids, links, marcação)
│   └── gerar-precache.js    # pós-build web: lista de arquivos para uso offline
├── store/screenshots/       # capturas prontas nos tamanhos das lojas
├── design/icon.svg          # ícone vetorial (fonte de todos os PNGs)
├── docs/
│   ├── CONTEUDO.md          # como atualizar os passos a partir da cartilha
│   └── LOJAS.md             # nome do pacote, textos, ícone, screenshots, privacidade
└── src/
    ├── app/                 # TELAS (Expo Router: cada arquivo é uma rota)
    │   ├── _layout.tsx      # pilha de navegação, cabeçalho, moldura mobile no web
    │   ├── index.tsx        # Início / onboarding
    │   ├── triagem.tsx      # Triagem inteligente (3 perguntas)
    │   ├── roteiro.tsx      # Roteiro dinâmico (?p=&s=&d=)
    │   ├── capitulos.tsx    # Sumário do guia (capítulos 1–12)
    │   ├── capitulo/[id].tsx# Capítulos fixos (renderizador por blocos)
    │   ├── ficha.tsx        # Ficha de registro do incidente (form + PDF)
    │   ├── alertas.tsx      # Alertas recentes (placeholder + feed opcional)
    │   ├── ajustes.tsx      # Acessibilidade: fonte, contraste, tema
    │   ├── sobre.tsx        # Sobre / Quem criou / aviso legal
    │   └── sucesso.tsx      # Mensagem final após recuperar
    ├── components/          # StepCard, AlertBox, ProgressTracker, PlatformIcon,
    │                        # RichText, Button, OptionCard, FollowCard, Screen…
    ├── content/             # TODO O CONTEÚDO (embutido = offline)
    │   ├── types.ts         # modelo de dados dos roteiros e capítulos
    │   ├── plataformas/     # um módulo por plataforma + resolveRoute()
    │   ├── capitulos/       # capítulos 1, 8, 9, 10, 11
    │   ├── ficha.ts         # campos do capítulo 12
    │   ├── alertas.ts       # alertas embutidos / URL de feed
    │   └── config.ts        # Instagram, textos legais, mensagem de sucesso/compartilhar
    ├── lib/                 # armazenamento local, links externos, PDF, detecção de aparelho
    └── theme/               # paleta (claro/escuro/alto contraste) e AppProvider
```

### Fluxo principal

```
Início ──► Triagem (1. plataforma → 2. situação → 3. aparelho) ──► Roteiro dinâmico
                                                                      │
             ┌────────── “Voltar aos passos de ‘Ainda consigo entrar’” ┘
             ▼
   Roteiro “Ainda consigo entrar” ──► todos os passos marcados ──► Parabéns + Seguir + Compartilhar
```

`resolveRoute(plataforma, situação, aparelho)` (em `src/content/plataformas/index.ts`) devolve os passos do aparelho escolhido ou, quando a cartilha não diferencia aparelhos, os passos comuns. As telas nunca têm texto de roteiro “chumbado”: atualizar conteúdo = editar `src/content/`.

### Decisões técnicas

- **Offline**: todo o conteúdo está no bundle. No web, `sw.js` pré-carrega todos os arquivos após a primeira visita.
- **Persistência local**: AsyncStorage (no web, `localStorage`) para progresso, preferências e ficha. Nada sai do aparelho.
- **Sem login, sem analytics, sem permissões** (Android bloqueia microfone/armazenamento no `app.json`).
- **Links externos** sempre no navegador do sistema (`Linking.openURL` / `window.open`).
- **Acessibilidade**: fonte base 18 px com 4 níveis de ampliação, alto contraste, modo escuro, áreas de toque ≥ 48 px, `accessibilityRole`/`State` em checkboxes, rádios, links e barra de progresso.
- **Formato mobile no web**: em telas largas o app fica numa coluna de até 480 px.

## 3. Publicar a versão web

`npm run build:web` gera `dist/`, que é um site estático. Funciona em qualquer hospedagem estática com HTTPS (Netlify, Vercel, Cloudflare Pages, GitHub Pages, servidor próprio). Requisito: **redirecionar rotas desconhecidas para `/index.html`** (o arquivo `public/_redirects` já faz isso no Netlify/Cloudflare).

Depois de publicar, preencha `APP_PUBLIC_URL` em `src/content/config.ts` para o link entrar na mensagem de compartilhamento.

## 4. Publicar nas lojas

Veja **[docs/LOJAS.md](docs/LOJAS.md)** (contas de desenvolvedor, `eas build`, `eas submit`, textos de listagem, política de privacidade, classificação etária).

## 5. Atualizar o conteúdo

Veja **[docs/CONTEUDO.md](docs/CONTEUDO.md)**.

---

> Este aplicativo tem caráter orientativo e não substitui o atendimento da autoridade policial nem a assessoria jurídica. Os caminhos foram baseados na cartilha ‘Recupere Minha Conta’ (edição novembro 2026). Reprodução para fins educativos e sem fins lucrativos.
