/**
 * Texto padrão do app. Aplica automaticamente cor do tema e o tamanho de
 * fonte escolhido pela pessoa (acessibilidade). Use sempre no lugar de <Text>.
 */
import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { useApp } from '../theme/AppProvider';

export type TextVariant = 'display' | 'title' | 'heading' | 'body' | 'small' | 'caption' | 'label';

const BASE: Record<TextVariant, { size: number; weight: TextStyle['fontWeight']; lh: number }> = {
  display: { size: 30, weight: '800', lh: 1.2 },
  title: { size: 24, weight: '800', lh: 1.25 },
  heading: { size: 20, weight: '700', lh: 1.3 },
  body: { size: 18, weight: '400', lh: 1.5 },
  small: { size: 16, weight: '400', lh: 1.45 },
  caption: { size: 14, weight: '400', lh: 1.4 },
  label: { size: 13, weight: '700', lh: 1.3 },
};

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  muted?: boolean;
  color?: string;
  bold?: boolean;
  center?: boolean;
  style?: StyleProp<TextStyle>;
}

export function AppText({ variant = 'body', muted, color, bold, center, style, ...rest }: AppTextProps) {
  const { colors, fs } = useApp();
  const b = BASE[variant];
  const size = fs(b.size);
  return (
    <Text
      maxFontSizeMultiplier={1.6}
      {...rest}
      style={[
        {
          fontSize: size,
          lineHeight: Math.round(size * b.lh),
          fontWeight: bold ? '700' : b.weight,
          color: color ?? (muted ? colors.textMuted : colors.text),
          textAlign: center ? 'center' : undefined,
          letterSpacing: variant === 'label' ? 1 : undefined,
          textTransform: variant === 'label' ? 'uppercase' : undefined,
        },
        style,
      ]}
    />
  );
}
