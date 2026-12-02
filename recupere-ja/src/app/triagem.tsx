/**
 * Triagem inteligente: 3 perguntas → roteiro exato.
 *   1. Qual plataforma?
 *   2. Qual a sua situação?
 *   3. Qual aparelho você vai usar agora?
 * Uma pergunta por vez, com avanço automático ao tocar na resposta
 * (menos decisões para quem está sob estresse).
 *
 * Parâmetros opcionais (?p=google) pré-selecionam a plataforma.
 */
import React, { useMemo, useRef, useState } from 'react';
import { ScrollViewInstance, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { AlertBox, AppText, Button, OptionCard, PlatformIcon, Screen } from '../components';
import { useApp } from '../theme/AppProvider';
import { DEVICES, isPlatformId, PLATFORMS, PLATFORM_BY_ID, SITUATIONS } from '../content/plataformas';
import type { DeviceId, PlatformId, SituationId } from '../content/types';
import { detectDevice } from '../lib/device';

const QUESTIONS = ['Qual plataforma?', 'Qual a sua situação?', 'Qual aparelho você vai usar agora?'];

export default function Triagem() {
  const { colors } = useApp();
  const params = useLocalSearchParams<{ p?: string }>();
  const preset = isPlatformId(params.p) ? params.p : undefined;

  const [platform, setPlatform] = useState<PlatformId | undefined>(preset);
  const [situation, setSituation] = useState<SituationId | undefined>();
  const [step, setStep] = useState(preset ? 1 : 0);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const suggested = useMemo(() => detectDevice(), []);

  const go = (n: number) => {
    setStep(n);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const finish = (device: DeviceId) => {
    if (!platform || !situation) return;
    router.push({ pathname: '/roteiro', params: { p: platform, s: situation, d: device } });
  };

  return (
    <Screen ref={scrollRef} gap={14}>
      {/* Indicador de etapa */}
      <View style={{ flexDirection: 'row', gap: 6 }} accessibilityLabel={`Pergunta ${step + 1} de 3`}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={{ flex: 1, height: 8, borderRadius: 4, backgroundColor: i <= step ? colors.accent : colors.surfaceAlt }}
          />
        ))}
      </View>
      <AppText variant="label" muted>
        Pergunta {step + 1} de 3
      </AppText>
      <AppText variant="title" accessibilityRole="header">
        {QUESTIONS[step]}
      </AppText>

      {/* Resumo das respostas já dadas */}
      {step > 0 && platform ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Chip text={PLATFORM_BY_ID[platform].shortName} onPress={() => go(0)} />
          {step > 1 && situation ? (
            <Chip text={SITUATIONS.find((s) => s.id === situation)!.label} onPress={() => go(1)} />
          ) : null}
        </View>
      ) : null}

      {step === 0 ? (
        <>
          <AppText muted variant="small">
            Se mais de uma conta foi afetada, comece pelo <AppText variant="small" bold>e-mail</AppText>: é por ele que se recuperam as demais.
          </AppText>
          <View style={{ gap: 10 }}>
            {PLATFORMS.map((p) => (
              <OptionCard
                key={p.id}
                leading={<PlatformIcon id={p.id} size={44} />}
                title={p.shortName}
                subtitle={p.id === 'google' || p.id === 'outlook' || p.id === 'apple' ? 'Conta de e-mail · recupere primeiro' : undefined}
                selected={platform === p.id}
                onPress={() => {
                  setPlatform(p.id);
                  go(1);
                }}
              />
            ))}
          </View>
        </>
      ) : null}

      {step === 1 ? (
        <>
          <View style={{ gap: 10 }}>
            {SITUATIONS.map((s) => (
              <OptionCard
                key={s.id}
                icon={s.icon}
                title={s.label}
                subtitle={s.hint}
                selected={situation === s.id}
                onPress={() => {
                  setSituation(s.id);
                  go(2);
                }}
              />
            ))}
          </View>
          {platform === 'facebook' || platform === 'instagram' ? (
            <AlertBox
              tone="info"
              title="Dica importante"
              paragraphs={['Se o e-mail ligado a essa conta também foi invadido, recupere o e-mail primeiro. É para ele que a plataforma envia os alertas e os links de recuperação.']}
            />
          ) : null}
          <Button variant="ghost" icon="arrow-left" label="Voltar" onPress={() => go(0)} compact />
        </>
      ) : null}

      {step === 2 ? (
        <>
          <View style={{ gap: 10 }}>
            {DEVICES.map((d) => (
              <OptionCard
                key={d.id}
                icon={d.icon}
                title={d.label}
                badge={suggested === d.id ? 'Este aparelho' : undefined}
                onPress={() => finish(d.id)}
              />
            ))}
          </View>
          <AlertBox
            tone="warning"
            title="Use um aparelho confiável"
            paragraphs={['Se suspeita que este aparelho tem vírus, faça a recuperação em outro, de preferência seu ou de alguém de confiança. Senhas trocadas num aparelho contaminado podem ser roubadas de novo.']}
          />
          {platform === 'whatsapp' && situation === 'naoConsigo' ? (
            <AlertBox
              tone="info"
              title="WhatsApp se recupera no celular"
              paragraphs={['A recuperação só acontece no celular, com o chip do seu número. Pelo computador, dá apenas para falar com o suporte e avisar seus contatos.']}
            />
          ) : null}
          <Button variant="ghost" icon="arrow-left" label="Voltar" onPress={() => go(1)} compact />
        </>
      ) : null}
    </Screen>
  );
}

/** Resposta já dada; tocar volta para alterá-la. */
function Chip({ text, onPress }: { text: string; onPress: () => void }) {
  const { colors } = useApp();
  return (
    <Button
      compact
      variant="outline"
      iconRight="pencil"
      label={text}
      onPress={onPress}
      accessibilityHint="Alterar esta resposta"
      style={{ minHeight: 40, paddingVertical: 6, borderColor: colors.accent }}
    />
  );
}
