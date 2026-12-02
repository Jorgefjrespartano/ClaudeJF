/**
 * Sumário do guia completo (mesma ordem da cartilha, capítulos 1 a 12).
 */
import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { AppText, OptionCard, PlatformIcon, Screen } from '../components';
import { CHAPTERS } from '../content/capitulos';
import { PLATFORMS } from '../content/plataformas';

export default function Capitulos() {
  const first = CHAPTERS.filter((c) => c.number === 1);
  const rest = CHAPTERS.filter((c) => c.number > 1);
  return (
    <Screen gap={12}>
      <AppText variant="title" accessibilityRole="header">
        Guia completo
      </AppText>
      <AppText muted>Todo o conteúdo da cartilha “Recupere Minha Conta”, disponível mesmo sem internet.</AppText>

      {first.map((c) => (
        <OptionCard key={c.id} kind="nav" icon={c.icon} title={`${c.number}. ${c.title}`} subtitle={c.subtitle} onPress={() => router.push(`/capitulo/${c.id}`)} />
      ))}

      <AppText variant="label" muted style={{ marginTop: 8 }}>
        Roteiros por plataforma
      </AppText>
      <View style={{ gap: 10 }}>
        {PLATFORMS.map((p) => (
          <OptionCard
            key={p.id}
            kind="nav"
            leading={<PlatformIcon id={p.id} size={44} />}
            title={`${p.chapter}. ${p.name}`}
            subtitle="Escolher situação e aparelho"
            onPress={() => router.push({ pathname: '/triagem', params: { p: p.id } })}
          />
        ))}
      </View>

      <AppText variant="label" muted style={{ marginTop: 8 }}>
        Depois da recuperação
      </AppText>
      <View style={{ gap: 10 }}>
        {rest.map((c) => (
          <OptionCard key={c.id} kind="nav" icon={c.icon} title={`${c.number}. ${c.title}`} subtitle={c.subtitle} onPress={() => router.push(`/capitulo/${c.id}`)} />
        ))}
        <OptionCard kind="nav" icon="clipboard-text" title="12. Ficha de registro do incidente" subtitle="Formulário para preencher, salvar e compartilhar" onPress={() => router.push('/ficha')} />
      </View>
    </Screen>
  );
}
