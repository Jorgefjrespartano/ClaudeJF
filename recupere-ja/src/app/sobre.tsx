/**
 * Sobre / Quem criou — créditos, privacidade e aviso legal.
 */
import React from 'react';
import { View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Constants from 'expo-constants';
import { AlertBox, AppText, Button, FollowCard, Screen } from '../components';
import { useApp } from '../theme/AppProvider';
import { APP_STORE_NAME, CARTILHA_SITE, INSTAGRAM_HANDLE, LEGAL_NOTICE } from '../content/config';
import { openExternal } from '../lib/actions';

export default function Sobre() {
  const { colors, fs } = useApp();
  const version = Constants.expoConfig?.version ?? '1.0.0';
  return (
    <Screen gap={16} footer={false}>
      <View style={{ alignItems: 'center', gap: 8, paddingVertical: 8 }}>
        <View style={{ width: fs(72), height: fs(72), borderRadius: 20, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' }}>
          <MaterialCommunityIcons name="shield-check" size={fs(44)} color="#2BB57D" />
        </View>
        <AppText variant="title" center accessibilityRole="header">
          {APP_STORE_NAME}
        </AppText>
        <AppText variant="caption" muted center>
          Versão {version} · Gratuito · Sem anúncios · Sem login
        </AppText>
      </View>

      <Section icon="book-open-page-variant" title="O conteúdo">
        <AppText>
          Os roteiros seguem fielmente a cartilha de orientação ao cidadão “Recupere Minha Conta”, de autoria do Delegado de Polícia <AppText bold>Higor Vinicius Nogueira Jorge</AppText> (edição revisada em novembro de 2026). Os caminhos foram conferidos nas centrais de ajuda oficiais de Google, Microsoft, Apple, Meta e WhatsApp.
        </AppText>
        <Button compact variant="ghost" icon="web" label={`Versão on-line: ${CARTILHA_SITE.display}`} onPress={() => openExternal(CARTILHA_SITE.url)} />
      </Section>

      <Section icon="account-tie" title="Quem divulga">
        <AppText>
          Este app é oferecido gratuitamente pelo <AppText bold>Delegado Jorge Figueiredo</AppText> (@{INSTAGRAM_HANDLE}), como ferramenta de utilidade pública, prevenção e inteligência cibernética para seguidores e cidadãos atendidos pela Polícia Civil.
        </AppText>
      </Section>

      <Section icon="incognito" title="Sua privacidade">
        <AppText>
          Não pedimos login, não coletamos dados pessoais e não usamos rastreadores. O progresso dos roteiros e a ficha do incidente ficam salvos apenas neste aparelho. Os links abrem os sites oficiais no seu navegador.
        </AppText>
      </Section>

      <AlertBox tone="warning" title="Aviso legal" paragraphs={[LEGAL_NOTICE]} />

      <FollowCard />
    </Screen>
  );
}

function Section({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  const { colors, fs } = useApp();
  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <MaterialCommunityIcons name={icon as never} size={fs(24)} color={colors.accent} />
        <AppText variant="heading">{title}</AppText>
      </View>
      {children}
    </View>
  );
}
