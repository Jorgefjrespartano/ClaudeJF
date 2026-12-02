/**
 * Botão grande e acessível (altura mínima 56px, área de toque generosa).
 */
import React from 'react';
import { Pressable, StyleProp, View, ViewStyle } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AppText } from './AppText';
import { useApp } from '../theme/AppProvider';

type Variant = 'primary' | 'brand' | 'outline' | 'ghost' | 'instagram';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
  iconRight?: keyof typeof MaterialCommunityIcons.glyphMap;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
  compact?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  iconRight,
  disabled,
  style,
  accessibilityHint,
  compact,
}: Props) {
  const { colors, fs } = useApp();
  const scheme = {
    primary: { bg: colors.accent, fg: colors.onAccent, border: colors.accent },
    brand: { bg: colors.brand, fg: colors.onBrand, border: colors.brand },
    outline: { bg: 'transparent', fg: colors.text, border: colors.border },
    ghost: { bg: 'transparent', fg: colors.link, border: 'transparent' },
    instagram: { bg: '#C13584', fg: '#FFFFFF', border: '#C13584' },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        {
          minHeight: compact ? 48 : 58,
          paddingHorizontal: 18,
          paddingVertical: compact ? 10 : 14,
          borderRadius: 14,
          backgroundColor: scheme.bg,
          borderWidth: variant === 'outline' ? 2 : 0,
          borderColor: scheme.border,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.99 : 1 }],
        },
        style,
      ]}
    >
      {icon ? (
        <MaterialCommunityIcons name={icon} size={fs(22)} color={scheme.fg} style={{ marginRight: 10 }} />
      ) : null}
      <View style={{ flexShrink: 1 }}>
        <AppText variant={compact ? 'small' : 'body'} bold color={scheme.fg} center>
          {label}
        </AppText>
      </View>
      {iconRight ? (
        <MaterialCommunityIcons name={iconRight} size={fs(22)} color={scheme.fg} style={{ marginLeft: 10 }} />
      ) : null}
    </Pressable>
  );
}
