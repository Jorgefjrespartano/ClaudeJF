/**
 * Modelo de dados dos roteiros de recuperação.
 *
 * Todo o conteúdo do app é estático (embutido no código) para funcionar
 * offline. Para atualizar um passo, edite o arquivo da plataforma em
 * `src/content/plataformas/` — nenhuma tela precisa mudar.
 *
 * MARCAÇÃO DE TEXTO (usada em `text`, `body` e `alternatives`):
 *   **Segurança › Senha**   → destaque de menu/botão (chip em negrito)
 *   [g.co/recover](https://g.co/recover) → link oficial clicável
 * Veja `src/components/RichText.tsx`.
 */

/** Identificador de cada plataforma atendida. */
export type PlatformId =
  | 'google'
  | 'outlook'
  | 'apple'
  | 'facebook'
  | 'instagram'
  | 'whatsapp';

/** As três situações da cartilha. */
export type SituationId = 'consigo' | 'naoConsigo' | 'perdido';

/** O aparelho que a pessoa vai usar AGORA para seguir o roteiro. */
export type DeviceId = 'computador' | 'iphone' | 'android';

/** Um passo numerado do roteiro. */
export interface Step {
  /**
   * Identificador estável do passo dentro do roteiro.
   * É usado como chave do progresso salvo — NÃO renumere ao editar
   * o texto; ao inserir um passo novo, crie um id novo.
   */
  id: string;
  /** Texto do passo, com a marcação descrita acima. */
  text: string;
  /**
   * Quando `true`, o passo manda refazer “Ainda consigo entrar” e a tela
   * mostra o botão “Voltar aos passos de ‘Ainda consigo entrar’”.
   */
  goToConsigo?: boolean;
}

/** Link oficial exibido na tabela “Endereços oficiais” da plataforma. */
export interface OfficialLink {
  label: string;
  /** Endereço curto, exatamente como aparece na cartilha. */
  display: string;
  url: string;
}

/**
 * Roteiro de uma situação. Os passos podem variar por aparelho
 * (`byDevice`) ou ser iguais para todos (`common`).
 * Regra de resolução (ver `resolveRoute`):
 *   1. se existir `byDevice[aparelho]`, usa esses passos;
 *   2. senão, usa `common`.
 */
export interface SituationGuide {
  common?: Step[];
  byDevice?: Partial<Record<DeviceId, Step[]>>;
  /** Caminho alternativo exibido apenas para o aparelho indicado. */
  alternatives?: Partial<Record<DeviceId, string>>;
  /** Observação curta exibida antes dos passos (opcional). */
  note?: string;
}

/** Caixa de alerta (“Atenção”) do capítulo. */
export interface Warning {
  title: string;
  paragraphs: string[];
}

/** Capítulo completo de uma plataforma. */
export interface PlatformGuide {
  id: PlatformId;
  /** Número do capítulo na cartilha (2 a 7). */
  chapter: number;
  name: string;
  shortName: string;
  /** Texto de abertura do capítulo. */
  intro: string;
  links: OfficialLink[];
  situations: Record<SituationId, SituationGuide>;
  warning: Warning;
}

/** Resultado já resolvido para plataforma + situação + aparelho. */
export interface ResolvedRoute {
  platform: PlatformGuide;
  situation: SituationId;
  device: DeviceId;
  steps: Step[];
  alternative?: string;
  note?: string;
  /** Chave única do roteiro, usada para salvar o progresso. */
  key: string;
}

/* ---------- Capítulos fixos ---------- */

/** Blocos de conteúdo dos capítulos fixos (renderizados em ChapterScreen). */
export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'bullets'; items: string[] }
  | { type: 'cards'; items: { title: string; text: string }[] }
  | { type: 'alert'; tone: 'info' | 'warning' | 'danger' | 'success'; title: string; text: string }
  | { type: 'faq'; items: { q: string; a: string }[] }
  | { type: 'glossary'; items: { term: string; definition: string }[] };

export interface Chapter {
  /** Slug usado na rota /capitulo/[id]. */
  id: string;
  number: number;
  title: string;
  subtitle: string;
  /** Nome do ícone MaterialCommunityIcons. */
  icon: string;
  blocks: ContentBlock[];
}
