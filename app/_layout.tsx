import * as Notifications from 'expo-notifications';
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {

  const router = useRouter()

  // Navigate to alarm screen when notification click
  useEffect(() => {
    const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
      console.log(response);
      router.push("/alarm")
    });

    return () => {
      responseListener.remove();
    };
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="alarm" options={{ headerShown: false }} />
    </Stack>
  );
}
