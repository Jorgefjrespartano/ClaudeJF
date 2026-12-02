# Como popular e atualizar o conteúdo a partir da cartilha

Todo o texto do app está em `src/content/`. Nenhuma tela precisa ser alterada para mudar um passo.

## 1. Onde está cada capítulo

| Cartilha | Arquivo |
|---|---|
| Cap. 1 – Os primeiros passos | `src/content/capitulos/index.ts` → `primeirosPassos` |
| Cap. 2 – Google e Gmail | `src/content/plataformas/google.ts` |
| Cap. 3 – Outlook e Hotmail | `src/content/plataformas/outlook.ts` |
| Cap. 4 – Conta Apple e iCloud | `src/content/plataformas/apple.ts` |
| Cap. 5 – Facebook | `src/content/plataformas/facebook.ts` |
| Cap. 6 – Instagram | `src/content/plataformas/instagram.ts` |
| Cap. 7 – WhatsApp | `src/content/plataformas/whatsapp.ts` |
| Cap. 8 – Golpes depois da invasão | `capitulos/index.ts` → `golpes` |
| Cap. 9 – Provas, ocorrência e direitos | `capitulos/index.ts` → `provas` |
| Cap. 10 – Para não acontecer de novo | `capitulos/index.ts` → `prevencao` |
| Cap. 11 – Dúvidas e glossário | `capitulos/index.ts` → `duvidas` |
| Cap. 12 – Ficha do incidente | `src/content/ficha.ts` |
| Textos legais, Instagram, mensagens | `src/content/config.ts` |
| Alertas recentes | `src/content/alertas.ts` |

## 2. Modelo de um capítulo de plataforma

```ts
export const google: PlatformGuide = {
  id: 'google',
  chapter: 2,
  name: 'Google e Gmail',
  shortName: 'Google / Gmail',
  intro: 'Texto de abertura do capítulo…',
  links: [ { label: 'Recuperar conta do Google', display: 'g.co/recover', url: 'https://g.co/recover' } ],
  situations: {
    consigo: {                       // “Ainda consigo entrar”
      byDevice: {                    // a cartilha separa por aparelho
        computador: [ { id: 'pc1', text: '…' } ],
        iphone:     [ { id: 'ios1', text: '…' } ],
        android:    [ { id: 'and1', text: '…' } ],
      },
    },
    naoConsigo: {                    // “Não consigo mais entrar”
      common: [ { id: 'n1', text: '…' }, { id: 'n8', text: '…', goToConsigo: true } ],
      alternatives: { iphone: 'ALTERNATIVA NO IPHONE…', android: 'ALTERNATIVA NO ANDROID…' },
    },
    perdido: { common: [ /* “Meu celular foi perdido ou roubado” */ ] },
  },
  warning: { title: 'Atenção', paragraphs: ['…', '…'] },
};
```

Regras:

1. **`byDevice` ou `common`** — se a cartilha traz blocos “COMPUTADOR / IPHONE / ANDROID”, use `byDevice`. Se o roteiro vale para qualquer aparelho, use `common`. Pode usar `byDevice` para só um aparelho: os outros caem em `common`.
2. **`alternatives`** — os quadros “ALTERNATIVA NO IPHONE/ANDROID” da cartilha. Aparecem só para o aparelho escolhido.
3. **`goToConsigo: true`** — use no passo “Ao recuperar, faça imediatamente os passos de ‘Ainda consigo entrar’”. A tela mostra o botão de voltar a esse roteiro.
4. **`id` do passo** — é a chave do progresso salvo no aparelho da pessoa.
   - Ao **corrigir o texto** de um passo, mantenha o `id`.
   - Ao **inserir** um passo novo, crie um `id` novo (ex.: `pc10`), mesmo que ele fique no meio. A numeração exibida é automática pela ordem do array.
   - Ao **remover**, apague o item; o progresso antigo daquele id é simplesmente ignorado.

## 3. Marcação do texto

| Na cartilha | No conteúdo | Resultado no app |
|---|---|---|
| Menu/botão em destaque (fundo cinza) | `**Segurança › Senha**` | Destaque em negrito com fundo |
| Endereço oficial | `[g.co/recover](https://g.co/recover)` | Link clicável que abre o navegador |
| E-mail | `[support@whatsapp.com](mailto:support@whatsapp.com)` | Abre o app de e-mail |

Use sempre `›` (U+203A) entre itens de menu, como na cartilha. Links precisam começar com `https://` ou `mailto:` — o validador recusa o resto.

## 4. Capítulos fixos (blocos)

Os capítulos 1, 8–11 são listas de blocos:

```ts
{ type: 'paragraph', text: '…' }
{ type: 'heading', text: 'Título de seção' }
{ type: 'steps', items: [{ title: 'Respire…', text: '…' }] }      // lista numerada com título
{ type: 'bullets', items: ['…', '…'] }
{ type: 'cards', items: [{ title: 'Falso recuperador', text: '…' }] }
{ type: 'alert', tone: 'info' | 'warning' | 'danger' | 'success', title: '…', text: '…' }
{ type: 'faq', items: [{ q: '…', a: '…' }] }                       // acordeão
{ type: 'glossary', items: [{ term: '…', definition: '…' }] }
```

## 5. Passo a passo para uma nova edição da cartilha

1. Extraia o texto do PDF (`pdftotext cartilha.pdf cartilha.txt`) para copiar sem erros de digitação.
2. Atualize capítulo por capítulo, seguindo a tabela da seção 1.
3. Atualize a edição em `src/content/config.ts` (`LEGAL_NOTICE`) e em `src/app/sobre.tsx`.
4. Rode `npm run test:content`. Ele imprime o número de passos por roteiro — compare com a cartilha.
5. Rode `npm run typecheck` e teste com `npm run web`.
6. Suba a versão em `app.json` (`version`) e publique (web: `npm run build:web`; lojas: `eas build` / `eas update`).

## 6. Alertas recentes sem atualizar o app

Publique um arquivo JSON (ex.: num site próprio) neste formato e coloque a URL em `ALERTS_FEED_URL` (`src/content/alertas.ts`):

```json
[
  { "id": "golpe-falso-suporte-2026-12", "date": "2026-12-02", "tag": "golpe",
    "title": "Falso suporte do WhatsApp", "text": "Ninguém do WhatsApp pede código…" }
]
```

`tag` aceita `golpe`, `dica` ou `aviso`. Sem internet, o app mostra os alertas embutidos. O app só faz um GET nessa URL; nenhum dado do usuário é enviado.
