import * as Notifications from 'expo-notifications';

// First, set the handler that will cause the notification
// to show the alert
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});


// Need to ask for Notification permission first only then notication will show up!
export const askPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    console.log(status);
};


export const invokeNotification = (hour: number, minute: number) => {
    // Second, call scheduleNotificationAsync()
    Notifications.scheduleNotificationAsync({
        content: {
            title: 'Look at that notification',
            body: "I'm so proud of myself!",
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: hour,
            minute: minute
        },
    });

    console.log("Schedule Alaram for: ", hour, minute);
}


export const cancelAllNotifications = async () => {
    try {
        await Notifications.cancelAllScheduledNotificationsAsync();
        console.log('All pending notifications have been canceled.');
    } catch (error) {
        console.error('Error canceling notifications:', error);
    }
};