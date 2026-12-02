/**
 * Layout raiz: provedor de tema/progresso, navegação em pilha e,
 * no navegador, a “moldura” de celular (o app web mantém formato mobile).
 */
import React, { useEffect } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { router, Stack } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from '../theme/AppProvider';
import { setupWeb } from '../lib/web';

function RootStack() {
  const { colors, fs, ready } = useApp();

  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.brand },
          headerTintColor: colors.onBrand,
          headerTitleStyle: { fontWeight: '700', fontSize: fs(18) },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.bg },
          animation: 'slide_from_right',
          // Atalho para a tela inicial em todas as telas (útil quando se abre um link direto).
          headerRight: () => (
            <Pressable
              onPress={() => (router.canDismiss() ? router.dismissTo('/') : router.replace('/'))}
              accessibilityRole="button"
              accessibilityLabel="Ir para o início"
              hitSlop={12}
              style={{ padding: 6 }}
            >
              <MaterialCommunityIcons name="home" size={fs(24)} color={colors.onBrand} />
            </Pressable>
          ),
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Recupere Já' }} />
        <Stack.Screen name="triagem" options={{ title: 'Montar meu roteiro' }} />
        <Stack.Screen name="roteiro" options={{ title: 'Seu roteiro' }} />
        <Stack.Screen name="capitulos" options={{ title: 'Guia completo' }} />
        <Stack.Screen name="capitulo/[id]" options={{ title: 'Capítulo' }} />
        <Stack.Screen name="ficha" options={{ title: 'Ficha do incidente' }} />
        <Stack.Screen name="alertas" options={{ title: 'Alertas recentes' }} />
        <Stack.Screen name="ajustes" options={{ title: 'Acessibilidade' }} />
        <Stack.Screen name="sobre" options={{ title: 'Sobre' }} />
        <Stack.Screen name="sucesso" options={{ title: 'Conta recuperada', headerBackVisible: false }} />
      </Stack>
    </>
  );
}

/** No web em telas largas, centraliza o app numa coluna com largura de celular. */
function WebPhoneFrame({ children }: { children: React.ReactNode }) {
  if (Platform.OS !== 'web') return <>{children}</>;
  return (
    <View style={{ flex: 1, backgroundColor: '#0B2E4F', alignItems: 'center' }}>
      <View
        style={{
          flex: 1,
          width: '100%',
          maxWidth: 480,
          overflow: 'hidden',
          // Sombra sutil para destacar a “tela do celular” no desktop.
          boxShadow: '0 0 40px rgba(0,0,0,0.35)',
        }}
      >
        {children}
      </View>
    </View>
  );
}

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === 'web') setupWeb();
  }, []);

  return (
    <SafeAreaProvider>
      <AppProvider>
        <WebPhoneFrame>
          <RootStack />
        </WebPhoneFrame>
      </AppProvider>
    </SafeAreaProvider>
  );
}
