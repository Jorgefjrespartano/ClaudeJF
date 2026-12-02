/**
 * Rodapé com o aviso legal obrigatório (presente em todas as telas).
 */
import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';
import { useApp } from '../theme/AppProvider';
import { LEGAL_NOTICE } from '../content/config';

export function LegalFooter() {
  const { colors } = useApp();
  return (
    <View style={{ marginTop: 28, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border }}>
      <AppText variant="caption" muted>
        {LEGAL_NOTICE}
      </AppText>
    </View>
  );
}
