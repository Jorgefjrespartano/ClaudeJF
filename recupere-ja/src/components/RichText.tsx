/**
 * Renderiza a marcação simples usada no conteúdo da cartilha:
 *   **Menu › Opção**        → destaque (negrito com fundo, como na cartilha)
 *   [texto](https://url)    → link oficial clicável (abre no navegador)
 * Qualquer outro texto é exibido normalmente.
 */
import React from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { AppText, TextVariant } from './AppText';
import { useApp } from '../theme/AppProvider';
import { openExternal } from '../lib/actions';

type Token =
  | { kind: 'text'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'link'; value: string; url: string };

const PATTERN = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;

/** Converte a string marcada em tokens. Exportado para testes. */
export function tokenize(input: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of input.matchAll(PATTERN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push({ kind: 'text', value: input.slice(last, idx) });
    if (m[1] !== undefined) out.push({ kind: 'bold', value: m[1] });
    else out.push({ kind: 'link', value: m[2], url: m[3] });
    last = idx + m[0].length;
  }
  if (last < input.length) out.push({ kind: 'text', value: input.slice(last) });
  return out;
}

/** Remove a marcação (para compartilhar/exportar como texto puro). */
export function plainText(input: string): string {
  return tokenize(input)
    .map((t) => t.value)
    .join('');
}

interface Props {
  text: string;
  variant?: TextVariant;
  muted?: boolean;
  color?: string;
  style?: StyleProp<TextStyle>;
  /** Quando false, destaques aparecem só em negrito (sem fundo). */
  chips?: boolean;
}

export function RichText({ text, variant = 'body', muted, color, style, chips = true }: Props) {
  const { colors } = useApp();
  const tokens = tokenize(text);
  return (
    <AppText variant={variant} muted={muted} color={color} style={style}>
      {tokens.map((t, i) => {
        if (t.kind === 'text') return <Text key={i}>{t.value}</Text>;
        if (t.kind === 'bold')
          return (
            <Text
              key={i}
              style={{
                fontWeight: '700',
                color: chips ? colors.chipText : undefined,
                backgroundColor: chips ? colors.chipBg : undefined,
              }}
            >
              {chips ? `\u200A${t.value}\u200A` : t.value}
            </Text>
          );
        return (
          <Text
            key={i}
            accessibilityRole="link"
            accessibilityHint="Abre o site oficial no navegador"
            onPress={() => openExternal(t.url)}
            style={{ color: colors.link, fontWeight: '700', textDecorationLine: 'underline' }}
          >
            {t.value}
          </Text>
        );
      })}
    </AppText>
  );
}
