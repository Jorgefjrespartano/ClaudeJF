/**
 * Estrutura comum das telas: rolagem, espaçamento, rodapé legal opcional.
 */
import React, { forwardRef } from 'react';
import { ScrollView, ScrollViewInstance, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../theme/AppProvider';
import { LegalFooter } from './LegalFooter';

interface Props {
  children: React.ReactNode;
  footer?: boolean;
  /** Espaço entre os blocos da tela. */
  gap?: number;
}

export const Screen = forwardRef<ScrollViewInstance, Props>(function Screen({ children, footer = true, gap = 16 }, ref) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      ref={ref}
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 18, paddingBottom: 32 + insets.bottom }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={{ gap }}>{children}</View>
      {footer ? <LegalFooter /> : null}
    </ScrollView>
  );
});
