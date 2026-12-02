/**
 * Barra de progresso do roteiro (“3 de 9 passos concluídos”).
 */
import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';
import { useApp } from '../theme/AppProvider';

interface Props {
  done: number;
  total: number;
  label?: string;
}

export function ProgressTracker({ done, total, label }: Props) {
  const { colors } = useApp();
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: total, now: done, text: `${done} de ${total} passos concluídos` }}
      style={{ gap: 8 }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <AppText variant="small" bold>
          {label ?? 'Seu progresso'}
        </AppText>
        <AppText variant="small" bold color={colors.accent}>
          {done} de {total} {total === 1 ? 'passo' : 'passos'}
        </AppText>
      </View>
      <View style={{ height: 12, borderRadius: 6, backgroundColor: colors.surfaceAlt, overflow: 'hidden', borderWidth: 1, borderColor: colors.border }}>
        <View style={{ width: `${pct}%`, height: '100%', backgroundColor: colors.accent, borderRadius: 6 }} />
      </View>
    </View>
  );
}
