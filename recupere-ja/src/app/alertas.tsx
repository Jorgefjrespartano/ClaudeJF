/**
 * Alertas recentes — espaço para conteúdo do Delegado Jorge Figueiredo.
 * Mostra os alertas embutidos e, se `ALERTS_FEED_URL` estiver configurado,
 * tenta buscar alertas novos (sem enviar nenhum dado do usuário).
 */
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { AlertBox, AppText, FollowCard, Screen } from '../components';
import { useApp } from '../theme/AppProvider';
import { Alert, ALERTS_FEED_URL, BUILTIN_ALERTS } from '../content/alertas';

const TAG_LABEL: Record<Alert['tag'], string> = { golpe: 'Golpe', dica: 'Dica', aviso: 'Aviso' };

export default function Alertas() {
  const { colors } = useApp();
  const [alerts, setAlerts] = useState<Alert[]>(BUILTIN_ALERTS);
  const [remote, setRemote] = useState(false);

  useEffect(() => {
    if (!ALERTS_FEED_URL) return;
    fetch(ALERTS_FEED_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list: Alert[]) => {
        if (Array.isArray(list) && list.length) {
          setAlerts(list);
          setRemote(true);
        }
      })
      .catch(() => {
        /* offline: mantém os alertas embutidos */
      });
  }, []);

  return (
    <Screen gap={14}>
      <AppText variant="title" accessibilityRole="header">
        Alertas recentes
      </AppText>
      {!remote ? (
        <AlertBox
          tone="info"
          title="Em breve: alertas do Delegado"
          paragraphs={['Este espaço receberá alertas sobre golpes em circulação. Enquanto isso, veja abaixo os golpes mais comuns descritos na cartilha.']}
        />
      ) : null}
      {alerts.map((a) => (
        <View
          key={a.id}
          style={{ backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 6 }}
        >
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <View
              style={{
                backgroundColor: a.tag === 'golpe' ? colors.danger.bg : colors.success.bg,
                borderRadius: 999,
                paddingHorizontal: 10,
                paddingVertical: 2,
              }}
            >
              <AppText variant="caption" bold color={a.tag === 'golpe' ? colors.danger.title : colors.success.title}>
                {TAG_LABEL[a.tag]}
              </AppText>
            </View>
            {remote ? (
              <AppText variant="caption" muted>
                {new Date(a.date + 'T12:00:00').toLocaleDateString('pt-BR')}
              </AppText>
            ) : null}
          </View>
          <AppText variant="heading">{a.title}</AppText>
          <AppText variant="small" muted>
            {a.text}
          </AppText>
        </View>
      ))}
      <FollowCard title="Alertas diários no Instagram" text="Os alertas mais recentes são publicados primeiro no perfil do Delegado Jorge Figueiredo." />
    </Screen>
  );
}
