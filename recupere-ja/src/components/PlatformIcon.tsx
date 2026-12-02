/**
 * Ícone da plataforma em um selo com a cor da marca.
 */
import React from 'react';
import { View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { PlatformId } from '../content/types';
import { PLATFORM_COLORS } from '../theme/colors';

const ICON: Record<PlatformId, keyof typeof MaterialCommunityIcons.glyphMap> = {
  google: 'google',
  outlook: 'microsoft-outlook',
  apple: 'apple',
  facebook: 'facebook',
  instagram: 'instagram',
  whatsapp: 'whatsapp',
};

export function PlatformIcon({ id, size = 48 }: { id: PlatformId; size?: number }) {
  return (
    <View
      importantForAccessibility="no"
      accessibilityElementsHidden
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        backgroundColor: PLATFORM_COLORS[id],
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <MaterialCommunityIcons name={ICON[id]} size={size * 0.6} color="#FFFFFF" />
    </View>
  );
}
