import { Stack } from 'expo-router';

export default function HealthCheckLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="add-trip" />
      <Stack.Screen name="add-contact" />
    </Stack>
  );
}
