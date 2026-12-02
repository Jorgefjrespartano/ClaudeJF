# Publicação nas lojas (gratuito)

## Identidade

| Item | Valor |
|---|---|
| Nome do app (ícone) | **Recupere Já** |
| Nome completo na loja | **Recupere Já – Delegado Jorge Figueiredo** |
| Pacote Android / Bundle iOS | `br.com.delegadojorgefigueiredo.recupereja` |
| Esquema de link | `recupereja://` |
| Categoria | Utilitários (secundária: Educação) |
| Preço | Gratuito, sem compras no app, sem anúncios |
| Idioma | Português (Brasil) |

> O pacote não pode ser trocado depois da primeira publicação. Se preferir um domínio próprio (ex.: `br.gov.<estado>.pc.recupereja`, caso a publicação seja institucional), altere em `app.json` **antes** do primeiro build.

## Ícone

- Fonte vetorial: `design/icon.svg` — escudo verde-segurança com seta circular (“recuperar”) e check, sobre azul-escuro institucional.
- Gerados: `assets/icon.png` (1024×1024, iOS/loja), `assets/android-icon-foreground.png` + `android-icon-monochrome.png` (ícone adaptativo, fundo `#0B2E4F`), `assets/splash-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`.
- Ícone 512×512 para a Play Store: use `public/icon-512.png`.
- O ícone não usa brasão, distintivo ou símbolos oficiais da Polícia Civil — as lojas exigem autorização documentada para isso. Se houver autorização formal, é possível incluí-los depois.

## Screenshots (prontas em `store/screenshots/`)

| Pasta | Tamanho | Uso |
|---|---|---|
| `iphone-6.7/` | 1290×2796 | App Store (iPhone 6,7"/6,9") |
| `android/` | 1080×1920 | Google Play (telefone) |

Ordem sugerida e legenda (para sobrepor em ferramenta de design, se quiser):

1. `1-inicio` — “Conta invadida? Recupere de graça, pelo caminho oficial.”
2. `2-triagem` — “3 perguntas e o roteiro exato para o seu caso.”
3. `3-roteiro` — “Passo a passo com links oficiais. Marque o que já fez.”
4. `4-golpes` — “Não caia no segundo golpe: conheça os mais comuns.”
5. `5-ficha` — “Organize as provas para o B.O. e o banco.”
6. `6-sucesso` — “Recuperou? Proteja-se e ajude quem precisa.”

Para regenerar após mudanças visuais: `npm run build:web && npm run screenshots` (usa Playwright/Chromium; script em `scripts/gerar-screenshots.js`).

## Textos de listagem

**Descrição curta (Play Store, até 80 caracteres)**
> Recupere contas invadidas de Google, Instagram, WhatsApp e mais. Grátis.

**Subtítulo (App Store, até 30 caracteres)**
> Guia oficial contra invasões

**Descrição completa**
> Sua conta foi invadida ou você perdeu o acesso? O Recupere Já te guia passo a passo, de forma oficial e gratuita.
>
> Responda 3 perguntas — qual plataforma, qual a sua situação e qual aparelho você vai usar — e receba o roteiro exato para recuperar sua conta do Google/Gmail, Outlook/Hotmail, Conta Apple/iCloud, Facebook, Instagram ou WhatsApp.
>
> • Passos numerados, com links para os sites oficiais
> • Marque cada etapa concluída — o progresso fica salvo
> • Funciona sem internet
> • Golpes que aparecem depois da invasão (falso suporte, falso recuperador, código por engano)
> • Provas, boletim de ocorrência e seus direitos (MED do Pix, prazo de representação, registros de acesso)
> • Ficha do incidente para preencher e salvar em PDF
> • Letra grande, alto contraste e modo escuro
> • Sem login, sem anúncios, sem coleta de dados
>
> Conteúdo baseado na cartilha “Recupere Minha Conta”, do Delegado de Polícia Higor Vinicius Nogueira Jorge. Apoiado e divulgado pelo Delegado Jorge Figueiredo (@delegadojorgefigueiredo).
>
> Este aplicativo tem caráter orientativo e não substitui o atendimento da autoridade policial nem a assessoria jurídica.

**Palavras-chave (App Store, até 100 caracteres)**
> conta invadida,recuperar conta,hackeado,golpe,whatsapp clonado,instagram,senha,segurança,polícia

## Privacidade (formulários das lojas)

- **Google Play – Segurança dos dados**: “Não coleta dados” e “Não compartilha dados”. Dados ficam só no aparelho.
- **App Store – Privacidade**: “Dados não coletados”.
- **Política de privacidade (URL obrigatória)**: publique uma página simples, por exemplo:
  > O app Recupere Já não coleta, armazena em servidores nem compartilha dados pessoais. O progresso dos roteiros e a ficha do incidente ficam gravados apenas no aparelho do usuário e podem ser apagados no próprio app. Links externos levam aos sites oficiais das plataformas, sujeitos às políticas delas.
- **Classificação etária**: Livre / 4+ (menciona golpes e crimes apenas de forma educativa).

## Build e envio (EAS)

```bash
npm i -g eas-cli            # ou use npx eas-cli@latest
eas login
eas init                    # vincula o projeto à conta Expo (preenche o projectId)
eas build -p android --profile production   # gera .aab para a Play Store
eas build -p ios --profile production       # gera .ipa (exige conta Apple Developer)
eas submit -p android
eas submit -p ios
```

Contas necessárias: Google Play Console (taxa única) e Apple Developer Program (anual). Para teste interno no Android sem loja: `eas build -p android --profile preview` gera um `.apk` instalável.

## Observações para a revisão das lojas

- A Apple pode questionar apps que se apresentam como “oficiais”. A listagem deixa claro que é conteúdo orientativo baseado em cartilha, divulgado pelo Delegado, e o aviso legal está em todas as telas. Evite o termo “app oficial da Polícia” sem autorização institucional por escrito.
- O nome de terceiros (Google, Apple, Meta, Microsoft, WhatsApp) aparece só para identificar as plataformas (uso nominativo). Os ícones são genéricos do pacote Material Design Icons.
