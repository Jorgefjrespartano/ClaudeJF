/**
 * Caixa de alerta (equivalente às caixas “Atenção” e “Como usar” da cartilha).
 */
import React from 'react';
import { View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AppText } from './AppText';
import { RichText } from './RichText';
import { useApp } from '../theme/AppProvider';

export type AlertTone = 'info' | 'warning' | 'danger' | 'success';

const ICONS: Record<AlertTone, keyof typeof MaterialCommunityIcons.glyphMap> = {
  info: 'information',
  warning: 'alert',
  danger: 'alert-octagon',
  success: 'check-decagram',
};

interface Props {
  tone?: AlertTone;
  title: string;
  /** Parágrafos com marcação RichText. */
  paragraphs?: string[];
  children?: React.ReactNode;
}

export function AlertBox({ tone = 'info', title, paragraphs, children }: Props) {
  const { colors, fs } = useApp();
  const c = colors[tone];
  return (
    <View
      accessibilityRole="summary"
      style={{
        backgroundColor: c.bg,
        borderColor: c.border,
        borderWidth: 1,
        borderLeftWidth: 6,
        borderRadius: 14,
        padding: 16,
        gap: 8,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <MaterialCommunityIcons name={ICONS[tone]} size={fs(22)} color={c.title} />
        <AppText variant="heading" color={c.title} style={{ flex: 1 }}>
          {title}
        </AppText>
      </View>
      {paragraphs?.map((p, i) => (
        <RichText key={i} text={p} color={c.text} chips={false} />
      ))}
      {children}
    </View>
  );
}
