/**
 * Acessibilidade: tamanho da letra, alto contraste e tema claro/escuro.
 */
import React from 'react';
import { Pressable, Switch, View } from 'react-native';
import { AppText, Button, Screen } from '../components';
import { FONT_SCALES, ThemeMode, useApp } from '../theme/AppProvider';
import { confirmAction } from '../lib/actions';

const THEMES: { value: ThemeMode; label: string }[] = [
  { value: 'system', label: 'Automático' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Escuro' },
];

export default function Ajustes() {
  const { colors, settings, updateSettings, resetAll } = useApp();

  return (
    <Screen gap={18}>
      <AppText variant="title" accessibilityRole="header">
        Acessibilidade
      </AppText>

      <Group title="Tamanho da letra">
        <Segmented
          options={FONT_SCALES.map((f) => ({ value: String(f.value), label: f.label }))}
          value={String(settings.fontScale)}
          onChange={(v) => updateSettings({ fontScale: Number(v) })}
        />
        <AppText muted>Exemplo: siga os passos na ordem e marque o que for concluído.</AppText>
      </Group>

      <Group title="Aparência">
        <Segmented options={THEMES} value={settings.themeMode} onChange={(v) => updateSettings({ themeMode: v as ThemeMode })} />
      </Group>

      <Group title="Alto contraste">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <AppText style={{ flex: 1 }}>Cores mais fortes e bordas marcadas, para facilitar a leitura.</AppText>
          <Switch
            value={settings.highContrast}
            onValueChange={(v) => updateSettings({ highContrast: v })}
            accessibilityLabel="Alto contraste"
            trackColor={{ true: colors.accent, false: colors.border }}
          />
        </View>
      </Group>

      <Group title="Dados salvos">
        <AppText muted variant="small">
          O progresso dos roteiros fica apenas neste aparelho.
        </AppText>
        <Button
          variant="outline"
          compact
          icon="restart"
          label="Apagar progresso de todos os roteiros"
          onPress={() => confirmAction('Apagar todo o progresso?', 'Todos os passos marcados serão desmarcados.', resetAll)}
        />
      </Group>
    </Screen>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  const { colors } = useApp();
  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 12 }}>
      <AppText variant="heading">{title}</AppText>
      {children}
    </View>
  );
}

function Segmented({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  const { colors } = useApp();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup">
      {options.map((o) => {
        const sel = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected: sel }}
            style={{
              flexGrow: 1,
              minHeight: 48,
              minWidth: 80,
              paddingHorizontal: 12,
              borderRadius: 12,
              borderWidth: sel ? 2 : 1,
              borderColor: sel ? colors.accent : colors.border,
              backgroundColor: sel ? colors.accentSoft : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AppText variant="small" bold={sel}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
