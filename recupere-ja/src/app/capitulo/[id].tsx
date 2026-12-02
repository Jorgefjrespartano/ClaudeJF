/**
 * Renderizador genérico dos capítulos fixos.
 * Cada tipo de bloco (`ContentBlock`) tem um componente correspondente.
 */
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AlertBox, AppText, Button, FollowCard, RichText, Screen } from '../../components';
import { useApp } from '../../theme/AppProvider';
import { CHAPTER_BY_ID } from '../../content/capitulos';
import type { ContentBlock } from '../../content/types';

export default function CapituloScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chapter = id ? CHAPTER_BY_ID[id] : undefined;

  if (!chapter) {
    return (
      <Screen>
        <AlertBox tone="warning" title="Capítulo não encontrado" />
        <Button label="Ver guia completo" onPress={() => router.replace('/capitulos')} />
      </Screen>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: `Capítulo ${chapter.number}` }} />
      <Screen gap={16}>
        <View style={{ gap: 4 }}>
          <AppText variant="label" muted>
            Capítulo {chapter.number}
          </AppText>
          <AppText variant="title" accessibilityRole="header">
            {chapter.title}
          </AppText>
        </View>
        {chapter.blocks.map((b, i) => (
          <Block key={i} block={b} />
        ))}

        {chapter.id === 'primeiros-passos' ? (
          <Button label="Montar meu roteiro agora" icon="arrow-right-bold-circle" onPress={() => router.push('/triagem')} />
        ) : null}
        {chapter.id === 'provas' ? (
          <Button variant="brand" label="Preencher a ficha do incidente" icon="clipboard-text" onPress={() => router.push('/ficha')} />
        ) : null}
        {chapter.id === 'prevencao' || chapter.id === 'golpes' ? <FollowCard /> : null}
      </Screen>
    </>
  );
}

function Block({ block }: { block: ContentBlock }) {
  const { colors, fs } = useApp();
  switch (block.type) {
    case 'paragraph':
      return <RichText text={block.text} chips={false} />;
    case 'heading':
      return (
        <AppText variant="heading" accessibilityRole="header" style={{ marginTop: 6 }}>
          {block.text}
        </AppText>
      );
    case 'alert':
      return <AlertBox tone={block.tone} title={block.title} paragraphs={[block.text]} />;
    case 'steps':
      return (
        <View style={{ gap: 0, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, overflow: 'hidden' }}>
          {block.items.map((it, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 14, padding: 16, borderTopWidth: i ? 1 : 0, borderTopColor: colors.border }}>
              <AppText variant="title" color={colors.accent} style={{ width: fs(26) }}>
                {i + 1}
              </AppText>
              <View style={{ flex: 1, gap: 4 }}>
                <AppText variant="heading">{it.title}</AppText>
                <RichText text={it.text} variant="small" muted chips={false} />
              </View>
            </View>
          ))}
        </View>
      );
    case 'bullets':
      return (
        <View style={{ gap: 10 }}>
          {block.items.map((t, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
              <MaterialCommunityIcons name="check-circle" size={fs(20)} color={colors.accent} style={{ marginTop: 3 }} />
              <View style={{ flex: 1 }}>
                <RichText text={t} chips={false} />
              </View>
            </View>
          ))}
        </View>
      );
    case 'cards':
      return (
        <View style={{ gap: 10 }}>
          {block.items.map((c, i) => (
            <View key={i} style={{ padding: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, gap: 6, borderLeftWidth: 6, borderLeftColor: colors.accent }}>
              <AppText variant="heading">{c.title}</AppText>
              <RichText text={c.text} variant="small" muted chips={false} />
            </View>
          ))}
        </View>
      );
    case 'faq':
      return (
        <View style={{ gap: 10 }}>
          {block.items.map((f, i) => (
            <FaqItem key={i} q={f.q} a={f.a} />
          ))}
        </View>
      );
    case 'glossary':
      return (
        <View style={{ borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, overflow: 'hidden' }}>
          {block.items.map((g, i) => (
            <View key={i} style={{ padding: 16, gap: 4, borderTopWidth: i ? 1 : 0, borderTopColor: colors.border }}>
              <AppText variant="body" bold color={colors.accent}>
                {g.term}
              </AppText>
              <AppText variant="small">{g.definition}</AppText>
            </View>
          ))}
        </View>
      );
  }
}

/** Pergunta expansível (acordeão) — reduz o volume de texto na tela. */
function FaqItem({ q, a }: { q: string; a: string }) {
  const { colors, fs } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderRadius: 16, borderWidth: 1, borderColor: open ? colors.accent : colors.border, backgroundColor: colors.surface }}>
      <Pressable
        onPress={() => setOpen((v) => !v)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16, minHeight: 56 }}
      >
        <AppText variant="body" bold style={{ flex: 1 }}>
          {q}
        </AppText>
        <MaterialCommunityIcons name={open ? 'chevron-up' : 'chevron-down'} size={fs(26)} color={colors.textMuted} />
      </Pressable>
      {open ? (
        <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          <RichText text={a} chips={false} />
        </View>
      ) : null}
    </View>
  );
}
