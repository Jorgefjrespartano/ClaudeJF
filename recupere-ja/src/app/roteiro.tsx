/**
 * Roteiro dinâmico: monta os passos para plataforma + situação + aparelho
 * (parâmetros ?p=&s=&d=) a partir de `resolveRoute`.
 *
 * Recursos: checkboxes com progresso salvo, links oficiais clicáveis,
 * caixas de atenção, alternativa por aparelho, botão de volta a
 * “Ainda consigo entrar” e mensagem de sucesso ao concluir.
 */
import React, { useEffect, useMemo, useRef } from 'react';
import { Pressable, ScrollViewInstance, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import {
  AlertBox,
  AppText,
  Button,
  FollowCard,
  OptionCard,
  PlatformIcon,
  ProgressTracker,
  Screen,
  StepCard,
} from '../components';
import { useApp } from '../theme/AppProvider';
import {
  DEVICE_LABEL,
  DEVICES,
  isDeviceId,
  isPlatformId,
  isSituationId,
  resolveRoute,
  SITUATION_LABEL,
} from '../content/plataformas';
import { MENU_DISCLAIMER, SUCCESS_MESSAGE } from '../content/config';
import { KEYS, saveJSON } from '../lib/storage';
import { confirmAction, openExternal } from '../lib/actions';
import type { DeviceId, PlatformId, SituationId } from '../content/types';

export default function Roteiro() {
  const params = useLocalSearchParams<{ p?: string; s?: string; d?: string }>();
  const valid = isPlatformId(params.p) && isSituationId(params.s) && isDeviceId(params.d);

  if (!valid) {
    return (
      <Screen>
        <AlertBox tone="warning" title="Roteiro não encontrado" paragraphs={['Responda às 3 perguntas para montarmos o seu roteiro.']} />
        <Button label="Montar meu roteiro" icon="arrow-right" onPress={() => router.replace('/triagem')} />
      </Screen>
    );
  }
  return <RouteView p={params.p as PlatformId} s={params.s as SituationId} d={params.d as DeviceId} />;
}

function RouteView({ p, s, d }: { p: PlatformId; s: SituationId; d: DeviceId }) {
  const { colors, fs, isDone, toggleStep, resetRoute } = useApp();
  const scrollRef = useRef<ScrollViewInstance>(null);

  const route = useMemo(() => resolveRoute(p, s, d), [p, s, d]);
  const { platform, steps, key } = route;
  const done = steps.filter((st) => isDone(key, st.id)).length;
  const complete = steps.length > 0 && done === steps.length;

  // Guarda o roteiro atual para “Continuar meu roteiro” na tela inicial.
  useEffect(() => {
    saveJSON(KEYS.lastRoute, { p, s, d });
  }, [p, s, d]);

  const goToConsigo = () =>
    router.push({ pathname: '/roteiro', params: { p, s: 'consigo', d } });

  const switchDevice = (dev: DeviceId) => {
    router.setParams({ d: dev });
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <>
      <Stack.Screen options={{ title: platform.shortName }} />
      <Screen ref={scrollRef} gap={16}>
        {/* Cabeçalho do roteiro */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <PlatformIcon id={platform.id} size={fs(56)} />
          <View style={{ flex: 1 }}>
            <AppText variant="label" muted>
              Capítulo {platform.chapter}
            </AppText>
            <AppText variant="title" accessibilityRole="header">
              {platform.name}
            </AppText>
          </View>
        </View>

        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            padding: 14,
            gap: 10,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <MaterialCommunityIcons name="map-marker-path" size={fs(22)} color={colors.accent} />
            <AppText variant="heading" style={{ flex: 1 }}>
              {SITUATION_LABEL[route.situation]}
            </AppText>
          </View>
          {/* Troca rápida de aparelho */}
          <View style={{ flexDirection: 'row', gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel="Aparelho">
            {DEVICES.map((dev) => {
              const sel = dev.id === route.device;
              return (
                <Pressable
                  key={dev.id}
                  onPress={() => switchDevice(dev.id)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: sel }}
                  accessibilityLabel={dev.label}
                  style={{
                    flex: 1,
                    minHeight: 48,
                    borderRadius: 12,
                    borderWidth: sel ? 2 : 1,
                    borderColor: sel ? colors.accent : colors.border,
                    backgroundColor: sel ? colors.accentSoft : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: 6,
                  }}
                >
                  <MaterialCommunityIcons
                    name={dev.icon as never}
                    size={fs(20)}
                    color={sel ? colors.accent : colors.textMuted}
                  />
                  <AppText variant="caption" bold={sel}>
                    {dev.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <Button
            compact
            variant="ghost"
            icon="swap-horizontal"
            label="Trocar plataforma ou situação"
            onPress={() => router.push({ pathname: '/triagem', params: { p } })}
          />
        </View>

        <AppText variant="small" muted>
          {platform.intro}
        </AppText>

        {route.situation !== 'consigo' ? (
          <OptionCard
            kind="nav"
            icon="shoe-print"
            title="Antes de começar: os primeiros passos"
            subtitle="Aparelho confiável, e-mail primeiro, avisar contatos, guardar provas"
            onPress={() => router.push('/capitulo/primeiros-passos')}
          />
        ) : null}

        {route.note ? <AlertBox tone="info" title="Observação" paragraphs={[route.note]} /> : null}

        <ProgressTracker done={done} total={steps.length} />

        <AppText variant="label" muted>
          Siga na ordem · {DEVICE_LABEL[route.device]}
        </AppText>

        <View style={{ gap: 12 }}>
          {steps.map((st, i) => (
            <StepCard
              key={`${key}:${st.id}`}
              number={i + 1}
              text={st.text}
              done={isDone(key, st.id)}
              onToggle={() => toggleStep(key, st.id)}
              onGoToConsigo={st.goToConsigo ? goToConsigo : undefined}
            />
          ))}
        </View>

        {route.alternative ? (
          <AlertBox
            tone="info"
            title={`Alternativa no ${DEVICE_LABEL[route.device]}`}
            paragraphs={[route.alternative]}
          />
        ) : null}

        <AlertBox tone="warning" title={platform.warning.title} paragraphs={platform.warning.paragraphs} />

        <AppText variant="caption" muted>
          {MENU_DISCLAIMER}
        </AppText>

        {/* Conclusão */}
        {complete ? (
          <View style={{ gap: 12 }}>
            <AlertBox tone="success" title="Roteiro concluído!" paragraphs={[SUCCESS_MESSAGE]} />
            {route.situation !== 'consigo' ? (
              <Button
                variant="brand"
                icon="shield-lock"
                label="Agora: expulsar o invasor de vez"
                onPress={goToConsigo}
                accessibilityHint="Abre os passos de Ainda consigo entrar"
              />
            ) : null}
            <FollowCard title="Ajude outras pessoas" text="Compartilhe este app com quem precisa e siga o Delegado para receber alertas diários de golpes." />
          </View>
        ) : (
          <Button
            variant="brand"
            icon="check-decagram"
            label="Recuperei minha conta!"
            onPress={() => router.push({ pathname: '/sucesso', params: { p } })}
          />
        )}

        {/* Endereços oficiais */}
        <View style={{ gap: 8 }}>
          <AppText variant="heading">Endereços oficiais</AppText>
          <AppText variant="small" muted>
            Toque para abrir no navegador. Digite sempre o endereço oficial — nunca use links recebidos por mensagem.
          </AppText>
          <View style={{ borderRadius: 14, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' }}>
            {platform.links.map((l, i) => (
              <Pressable
                key={l.url}
                onPress={() => openExternal(l.url)}
                accessibilityRole="link"
                accessibilityLabel={`${l.label}: ${l.display}`}
                style={({ pressed }) => ({
                  padding: 14,
                  minHeight: 56,
                  backgroundColor: pressed ? colors.surfaceAlt : colors.surface,
                  borderTopWidth: i === 0 ? 0 : 1,
                  borderTopColor: colors.border,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                })}
              >
                <View style={{ flex: 1 }}>
                  <AppText variant="small" muted>
                    {l.label}
                  </AppText>
                  <AppText variant="body" bold color={colors.link}>
                    {l.display}
                  </AppText>
                </View>
                <MaterialCommunityIcons name="open-in-new" size={fs(20)} color={colors.link} />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Próximos passos */}
        <View style={{ gap: 10 }}>
          <AppText variant="heading">Depois de recuperar</AppText>
          <OptionCard kind="nav" icon="clipboard-text" title="Preencher a ficha do incidente" subtitle="Para o B.O., o banco e as plataformas" onPress={() => router.push('/ficha')} />
          <OptionCard kind="nav" icon="scale-balance" title="Provas, ocorrência e seus direitos" subtitle="MED, representação, registros de acesso" onPress={() => router.push('/capitulo/provas')} />
          <OptionCard kind="nav" icon="hook" title="Golpes que aparecem depois" onPress={() => router.push('/capitulo/golpes')} />
          <OptionCard kind="nav" icon="shield-lock" title="Para não acontecer de novo" onPress={() => router.push('/capitulo/prevencao')} />
        </View>

        {done > 0 ? (
          <Button
            compact
            variant="ghost"
            icon="restart"
            label="Desmarcar todos os passos deste roteiro"
            onPress={() =>
              confirmAction('Recomeçar roteiro?', 'Os passos marcados neste roteiro serão desmarcados.', () =>
                resetRoute(key),
              )
            }
          />
        ) : null}
      </Screen>
    </>
  );
}
