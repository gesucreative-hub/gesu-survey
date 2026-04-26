import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { initDatabase } from '../lib/db/init';
import { View, Text, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  const [dbInitialized, setDbInitialized] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function setup() {
      try {
        await initDatabase();
        setDbInitialized(true);
      } catch (e: any) {
        setError(e);
      }
    }
    setup();
  }, []);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' }}>
        <Text style={{ color: 'red' }}>Database initialization failed:</Text>
        <Text style={{ color: '#fff' }}>{error.message}</Text>
      </View>
    );
  }

  if (!dbInitialized) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' }}>
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1a1a1a' },
        headerTintColor: '#fff',
        contentStyle: { backgroundColor: '#121212' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'GesuSurvey' }} />
      <Stack.Screen name="respondents/index" options={{ title: 'Respondents' }} />
      <Stack.Screen name="respondents/[id]" options={{ title: 'Respondent Details' }} />
      <Stack.Screen name="templates/index" options={{ title: 'Templates' }} />
      <Stack.Screen name="templates/[id]" options={{ title: 'Template Builder' }} />
      <Stack.Screen name="interview/[respondentId]/[templateId]" options={{ title: 'Interview Session', headerShown: false }} />
    </Stack>
  );
}
