/**
 * Mensagem final após recuperação bem-sucedida.
 * Momento de maior gratidão do usuário → convite para seguir e compartilhar.
 */
import React from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AppText, Button, OptionCard, Screen } from '../components';
import { useApp } from '../theme/AppProvider';
import { SUCCESS_MESSAGE } from '../content/config';
import { openInstagram, shareApp } from '../lib/actions';
import { isPlatformId, PLATFORM_BY_ID } from '../content/plataformas';

export default function Sucesso() {
  const { colors, fs } = useApp();
  const { p } = useLocalSearchParams<{ p?: string }>();
  const platform = isPlatformId(p) ? PLATFORM_BY_ID[p] : undefined;

  return (
    <Screen gap={16}>
      <View style={{ alignItems: 'center', gap: 12, paddingVertical: 12 }}>
        <View
          style={{
            width: fs(96),
            height: fs(96),
            borderRadius: fs(48),
            backgroundColor: colors.accentSoft,
            borderWidth: 3,
            borderColor: colors.accent,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MaterialCommunityIcons name="shield-check" size={fs(56)} color={colors.accent} />
        </View>
        <AppText variant="display" center accessibilityRole="header">
          Parabéns!
        </AppText>
        {platform ? (
          <AppText variant="small" muted center>
            Conta {platform.shortName} recuperada
          </AppText>
        ) : null}
        <AppText center>{SUCCESS_MESSAGE.replace(/^Parabéns!\s*/, '')}</AppText>
      </View>

      <Button variant="instagram" icon="instagram" label="Seguir @delegadojorgefigueiredo" onPress={openInstagram} />
      <Button icon="share-variant" label="Compartilhar este app com quem precisa" onPress={shareApp} />

      <AppText variant="label" muted style={{ marginTop: 8 }}>
        Para fechar o caso
      </AppText>
      <OptionCard
        kind="nav"
        icon="shield-lock"
        title="Para não acontecer de novo"
        subtitle="Meia hora que evita a próxima invasão"
        onPress={() => router.push('/capitulo/prevencao')}
      />
      <OptionCard
        kind="nav"
        icon="scale-balance"
        title="Registre a ocorrência"
        subtitle="Prazo de 6 meses para representar; registros de acesso duram 6 meses"
        onPress={() => router.push('/capitulo/provas')}
      />
      <OptionCard kind="nav" icon="clipboard-text" title="Ficha do incidente" onPress={() => router.push('/ficha')} />
      <Button variant="ghost" icon="home" label="Voltar ao início" onPress={() => router.dismissTo('/')} />
    </Screen>
  );
}
