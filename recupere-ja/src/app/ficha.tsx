/**
 * Capítulo 12 — Ficha de registro do incidente (formulário preenchível).
 * Salva automaticamente no aparelho; exporta em PDF ou texto.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { AlertBox, AppText, Button, Screen } from '../components';
import { useApp } from '../theme/AppProvider';
import { EMPTY_FICHA, FICHA_CHECKS, FICHA_FIELDS, FICHA_FIELDS_FINAL, FichaData, FichaField } from '../content/ficha';
import { KEYS, loadJSON, saveJSON } from '../lib/storage';
import { confirmAction, shareText } from '../lib/actions';
import { exportFichaPdf, fichaToText } from '../lib/fichaExport';

export default function Ficha() {
  const { colors, fs } = useApp();
  const [data, setData] = useState<FichaData>(EMPTY_FICHA);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    loadJSON<FichaData>(KEYS.ficha, EMPTY_FICHA).then((d) => {
      setData({ fields: d.fields ?? {}, checks: d.checks ?? {}, updatedAt: d.updatedAt });
      setLoaded(true);
    });
  }, []);

  // Salvamento automático (com pequeno atraso para não gravar a cada tecla).
  const update = (next: FichaData) => {
    const stamped = { ...next, updatedAt: new Date().toISOString() };
    setData(stamped);
    setSaved(false);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      saveJSON(KEYS.ficha, stamped);
      setSaved(true);
    }, 500);
  };

  const setField = (id: string, v: string) => update({ ...data, fields: { ...data.fields, [id]: v } });
  const toggleCheck = (id: string) => update({ ...data, checks: { ...data.checks, [id]: !data.checks[id] } });

  const renderField = (f: FichaField) => (
    <View key={f.id} style={{ gap: 6 }}>
      <AppText variant="small" bold nativeID={`lbl-${f.id}`}>
        {f.label}
      </AppText>
      <TextInput
        value={data.fields[f.id] ?? ''}
        onChangeText={(v) => setField(f.id, v)}
        placeholder={f.placeholder}
        placeholderTextColor={colors.textMuted}
        multiline={f.multiline}
        accessibilityLabel={f.label}
        aria-labelledby={`lbl-${f.id}`}
        style={{
          minHeight: f.multiline ? 96 : 54,
          borderWidth: 1.5,
          borderColor: colors.border,
          borderRadius: 12,
          padding: 12,
          fontSize: fs(17),
          color: colors.text,
          backgroundColor: colors.surface,
          textAlignVertical: f.multiline ? 'top' : 'center',
        }}
      />
    </View>
  );

  if (!loaded) return <Screen>{null}</Screen>;

  const checkedCount = FICHA_CHECKS.filter((c) => data.checks[c.id]).length;

  return (
    <Screen gap={16}>
      <AppText variant="title" accessibilityRole="header">
        Ficha de registro do incidente
      </AppText>
      <AppText muted>
        Preencha enquanto os fatos estão frescos. Ela organiza as informações que serão pedidas no boletim de ocorrência, no banco e nos formulários das plataformas.
      </AppText>
      <AlertBox
        tone="info"
        title="Seus dados ficam só neste aparelho"
        paragraphs={['Nada é enviado para servidores. Você decide se quer salvar em PDF ou compartilhar.']}
      />

      {FICHA_FIELDS.map(renderField)}

      <View style={{ gap: 8 }}>
        <AppText variant="heading">Providências tomadas</AppText>
        <AppText variant="small" muted>
          {checkedCount} de {FICHA_CHECKS.length} marcadas
        </AppText>
        {FICHA_CHECKS.map((c) => {
          const on = !!data.checks[c.id];
          return (
            <Pressable
              key={c.id}
              onPress={() => toggleCheck(c.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              accessibilityLabel={c.label}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 12,
                minHeight: 54,
                borderRadius: 12,
                borderWidth: on ? 2 : 1,
                borderColor: on ? colors.accent : colors.border,
                backgroundColor: on ? colors.accentSoft : colors.surface,
              }}
            >
              <MaterialCommunityIcons
                name={on ? 'checkbox-marked' : 'checkbox-blank-outline'}
                size={fs(28)}
                color={on ? colors.accent : colors.textMuted}
              />
              <AppText variant="body" style={{ flex: 1 }}>
                {c.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {FICHA_FIELDS_FINAL.map(renderField)}

      <AppText variant="caption" muted accessibilityLiveRegion="polite">
        {saved ? '✓ Salvo neste aparelho' : data.updatedAt ? 'Salvando…' : ' '}
      </AppText>

      <Button icon="file-pdf-box" label="Salvar ou imprimir em PDF" onPress={() => exportFichaPdf(data)} />
      <Button
        variant="outline"
        icon="share-variant"
        label="Compartilhar como texto"
        onPress={() => shareText(fichaToText(data), 'Ficha de registro do incidente')}
      />
      <Button
        variant="ghost"
        icon="delete-outline"
        label="Apagar ficha"
        compact
        onPress={() =>
          confirmAction('Apagar a ficha?', 'Todas as informações preenchidas serão apagadas deste aparelho.', () => {
            if (timer.current) clearTimeout(timer.current);
            setData(EMPTY_FICHA);
            saveJSON(KEYS.ficha, EMPTY_FICHA);
          })
        }
      />
    </Screen>
  );
}
