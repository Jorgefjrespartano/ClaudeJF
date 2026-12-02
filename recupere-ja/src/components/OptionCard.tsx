/**
 * Opção grande e selecionável (usada na triagem e nos menus).
 */
import React from 'react';
import { Pressable, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AppText } from './AppText';
import { useApp } from '../theme/AppProvider';

interface Props {
  title: string;
  subtitle?: string;
  /** Elemento à esquerda (ex.: PlatformIcon). */
  leading?: React.ReactNode;
  /** Nome de um ícone MaterialCommunityIcons. */
  icon?: string;
  selected?: boolean;
  onPress: () => void;
  /** 'radio' para escolhas da triagem; 'nav' para itens de menu. */
  kind?: 'radio' | 'nav';
  badge?: string;
}

export function OptionCard({ title, subtitle, leading, icon, selected, onPress, kind = 'radio', badge }: Props) {
  const { colors, fs } = useApp();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={kind === 'radio' ? 'radio' : 'button'}
      accessibilityState={kind === 'radio' ? { selected: !!selected } : undefined}
      accessibilityLabel={subtitle ? `${title}. ${subtitle}` : title}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        padding: 16,
        minHeight: 72,
        borderRadius: 16,
        borderWidth: selected ? 3 : 1,
        borderColor: selected ? colors.accent : colors.border,
        backgroundColor: selected ? colors.accentSoft : pressed ? colors.surfaceAlt : colors.surface,
      })}
    >
      {leading}
      {!leading && icon ? (
        <View
          style={{
            width: fs(44),
            height: fs(44),
            borderRadius: 12,
            backgroundColor: colors.surfaceAlt,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MaterialCommunityIcons name={icon as keyof typeof MaterialCommunityIcons.glyphMap} size={fs(26)} color={colors.link} />
        </View>
      ) : null}
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="body" bold>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="small" muted>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {badge ? (
        <View style={{ backgroundColor: colors.accent, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
          <AppText variant="caption" bold color={colors.onAccent}>
            {badge}
          </AppText>
        </View>
      ) : null}
      {kind === 'radio' ? (
        <MaterialCommunityIcons
          name={selected ? 'radiobox-marked' : 'radiobox-blank'}
          size={fs(28)}
          color={selected ? colors.accent : colors.textMuted}
        />
      ) : (
        <MaterialCommunityIcons name="chevron-right" size={fs(28)} color={colors.textMuted} />
      )}
    </Pressable>
  );
}
