/**
 * Cartão de um passo do roteiro: número, texto com links oficiais e
 * caixa de seleção para marcar como concluído (progresso salvo).
 */
import React from 'react';
import { Pressable, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AppText } from './AppText';
import { plainText, RichText } from './RichText';
import { Button } from './Button';
import { useApp } from '../theme/AppProvider';

interface Props {
  number: number;
  text: string;
  done: boolean;
  onToggle: () => void;
  /** Mostra o botão “Voltar aos passos de ‘Ainda consigo entrar’”. */
  onGoToConsigo?: () => void;
}

export function StepCard({ number, text, done, onToggle, onGoToConsigo }: Props) {
  const { colors, fs } = useApp();
  return (
    <View
      style={{
        backgroundColor: done ? colors.accentSoft : colors.surface,
        borderColor: done ? colors.accent : colors.border,
        borderWidth: done ? 2 : 1,
        borderRadius: 16,
        padding: 16,
        gap: 12,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 14 }}>
        <View
          style={{
            width: fs(36),
            height: fs(36),
            borderRadius: 10,
            borderWidth: 2,
            borderColor: colors.accent,
            backgroundColor: done ? colors.accent : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          importantForAccessibility="no"
          accessibilityElementsHidden
        >
          <AppText variant="heading" color={done ? colors.onAccent : colors.accent}>
            {number}
          </AppText>
        </View>
        <View style={{ flex: 1 }}>
          <RichText
            text={text}
            style={done ? { textDecorationLine: 'none', opacity: 0.85 } : undefined}
          />
        </View>
      </View>

      <Pressable
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={`Passo ${number}: ${plainText(text)}`}
        accessibilityHint={done ? 'Toque para desmarcar' : 'Toque para marcar como concluído'}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          minHeight: 48,
          paddingHorizontal: 12,
          borderRadius: 12,
          backgroundColor: pressed ? colors.surfaceAlt : 'transparent',
          borderWidth: 1,
          borderColor: done ? colors.accent : colors.border,
          alignSelf: 'flex-start',
        })}
      >
        <MaterialCommunityIcons
          name={done ? 'checkbox-marked' : 'checkbox-blank-outline'}
          size={fs(28)}
          color={done ? colors.accent : colors.textMuted}
        />
        <AppText variant="small" bold color={done ? colors.accent : colors.text}>
          {done ? 'Concluído' : 'Marcar como feito'}
        </AppText>
      </Pressable>

      {onGoToConsigo ? (
        <Button
          compact
          variant="outline"
          icon="arrow-u-left-top"
          label="Voltar aos passos de ‘Ainda consigo entrar’"
          onPress={onGoToConsigo}
        />
      ) : null}
    </View>
  );
}
