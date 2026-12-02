/**
 * Chamada de engajamento: seguir o Delegado Jorge Figueiredo e
 * compartilhar o app. Reutilizada na Home, no fim dos roteiros e no Sobre.
 */
import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';
import { Button } from './Button';
import { useApp } from '../theme/AppProvider';
import { openInstagram, shareApp } from '../lib/actions';
import { INSTAGRAM_HANDLE } from '../content/config';

interface Props {
  title?: string;
  text?: string;
  showShare?: boolean;
}

export function FollowCard({
  title = 'Receba alertas de golpes',
  text = `Siga @${INSTAGRAM_HANDLE} no Instagram e fique um passo à frente dos golpistas.`,
  showShare = true,
}: Props) {
  const { colors } = useApp();
  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 18,
        gap: 12,
      }}
    >
      <AppText variant="heading">{title}</AppText>
      <AppText variant="small" muted>
        {text}
      </AppText>
      <Button variant="instagram" icon="instagram" label="Seguir o Delegado Jorge Figueiredo" onPress={openInstagram} />
      {showShare ? (
        <Button variant="outline" icon="share-variant" label="Compartilhar este app com quem precisa" onPress={shareApp} />
      ) : null}
    </View>
  );
}
