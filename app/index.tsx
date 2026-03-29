
import { askPermission, cancelAllNotifications, invokeNotification } from '@/services/notificationService';
import { useEffect } from 'react';
import { Button, Text, View } from "react-native";


export default function Index() {

  // When we come on page permission is asked
  useEffect(() => {
    askPermission();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Click the button below to invoke (in-app) notification bro!</Text>
      <Button
        title="Notify"
        onPress={invokeNotification}
      />
      <Button
        title="Stop notification"
        onPress={cancelAllNotifications}
      />
    </View>
  );
}
