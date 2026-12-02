/**
 * Tela inicial / onboarding.
 * Mensagem curta e acolhedora + um único botão principal: “Começar recuperação”.
 */
import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Button, FollowCard, OptionCard, PlatformIcon, Screen } from '../components';
import { useApp } from '../theme/AppProvider';
import { CREDITS } from '../content/config';
import { KEYS, loadJSON } from '../lib/storage';
import {
  DEVICE_LABEL,
  isDeviceId,
  isPlatformId,
  isSituationId,
  resolveRoute,
  SITUATION_LABEL,
} from '../content/plataformas';
import type { DeviceId, PlatformId, SituationId } from '../content/types';

type LastRoute = { p: PlatformId; s: SituationId; d: DeviceId } | null;

export default function Home() {
  const { colors, fs, progress } = useApp();
  const insets = useSafeAreaInsets();
  const [last, setLast] = useState<LastRoute>(null);

  // Recarrega o “continuar de onde parei” sempre que a tela volta ao foco.
  useFocusEffect(
    useCallback(() => {
      loadJSON<LastRoute>(KEYS.lastRoute, null).then((r) => {
        setLast(r && isPlatformId(r.p) && isSituationId(r.s) && isDeviceId(r.d) ? r : null);
      });
    }, []),
  );

  const lastInfo = last ? resolveRoute(last.p, last.s, last.d) : null;
  const lastDone = lastInfo ? (progress[lastInfo.key] ?? []).filter((id) => lastInfo.steps.some((s) => s.id === id)).length : 0;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Screen gap={18}>
        {/* Faixa institucional */}
        <View
          style={{
            backgroundColor: colors.brand,
            marginHorizontal: -18,
            marginTop: -18,
            paddingTop: insets.top + 28,
            paddingHorizontal: 22,
            paddingBottom: 28,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
            gap: 14,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View
              style={{
                width: fs(44),
                height: fs(44),
                borderRadius: 12,
                backgroundColor: '#0B7A50',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialCommunityIcons name="shield-check" size={fs(28)} color="#FFFFFF" />
            </View>
            <AppText variant="label" color="#9FD9BE">
              Orientação ao cidadão · Gratuito
            </AppText>
          </View>

          <AppText variant="display" color="#FFFFFF" accessibilityRole="header">
            Recupere Já
          </AppText>
          <AppText variant="body" color="#DCE7F1">
            Sua conta foi invadida ou você perdeu o acesso? Este app te guia passo a passo, de forma oficial e gratuita.
          </AppText>

          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }} accessibilityLabel="Plataformas atendidas: Google, Outlook, Apple, Facebook, Instagram e WhatsApp">
            {(['google', 'outlook', 'apple', 'facebook', 'instagram', 'whatsapp'] as PlatformId[]).map((id) => (
              <PlatformIcon key={id} id={id} size={fs(34)} />
            ))}
          </View>

          <Button
            label="Começar recuperação"
            icon="arrow-right-bold-circle"
            onPress={() => router.push('/triagem')}
            accessibilityHint="Responda 3 perguntas e receba o roteiro exato para o seu caso"
            style={{ marginTop: 6 }}
          />
          <AppText variant="caption" color="#B9C9D8">
            {CREDITS}
          </AppText>
        </View>

        {/* Continuar de onde parou */}
        {lastInfo ? (
          <OptionCard
            kind="nav"
            leading={<PlatformIcon id={lastInfo.platform.id} size={fs(44)} />}
            title="Continuar meu roteiro"
            subtitle={`${lastInfo.platform.shortName} · ${SITUATION_LABEL[lastInfo.situation]} · ${DEVICE_LABEL[lastInfo.device]} — ${lastDone} de ${lastInfo.steps.length} passos`}
            onPress={() => router.push({ pathname: '/roteiro', params: last! })}
          />
        ) : null}

        {/* Calma: mensagem de acolhimento */}
        <View
          style={{
            backgroundColor: colors.accentSoft,
            borderRadius: 16,
            padding: 16,
            flexDirection: 'row',
            gap: 12,
            borderWidth: 1,
            borderColor: colors.success.border,
          }}
        >
          <MaterialCommunityIcons name="hand-heart" size={fs(28)} color={colors.success.title} />
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="heading" color={colors.success.title}>
              Respire. Há um caminho oficial.
            </AppText>
            <AppText variant="small" color={colors.success.text}>
              A recuperação é gratuita. Ninguém precisa ser pago para isso — e nenhuma empresa pede o código que chegou por SMS.
            </AppText>
          </View>
        </View>

        <AppText variant="label" muted>
          Também neste guia
        </AppText>
        <View style={{ gap: 10 }}>
          <OptionCard kind="nav" icon="shoe-print" title="Os primeiros passos" subtitle="Leia antes de tudo, em qualquer caso" onPress={() => router.push('/capitulo/primeiros-passos')} />
          <OptionCard kind="nav" icon="book-open-variant" title="Guia completo" subtitle="Golpes, provas, direitos, prevenção e dúvidas" onPress={() => router.push('/capitulos')} />
          <OptionCard kind="nav" icon="clipboard-text" title="Ficha do incidente" subtitle="Organize os dados para o B.O. e o banco" onPress={() => router.push('/ficha')} />
          <OptionCard kind="nav" icon="bullhorn" title="Alertas recentes" subtitle="Golpes em circulação" onPress={() => router.push('/alertas')} />
          <OptionCard kind="nav" icon="format-size" title="Acessibilidade" subtitle="Tamanho da letra, contraste e modo escuro" onPress={() => router.push('/ajustes')} />
          <OptionCard kind="nav" icon="information" title="Sobre / Quem criou" onPress={() => router.push('/sobre')} />
        </View>

        <FollowCard />
      </Screen>
    </View>
  );
}
