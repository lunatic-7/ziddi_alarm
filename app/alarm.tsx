import { cancelAllNotifications } from "@/services/notificationService";
import { useNavigation, useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import CameraCapture from "./cameraCapture";


const Alarm = () => {

    const navigation = useNavigation()
    const router = useRouter()

    // When Alarm Stop Button Click move to home screen and cancel all alarms
    const onStopAlarm = () => {
        cancelAllNotifications();
        router.push("/");
    }

    const onCaptureUri = (uri : string | null) => {
        if (uri) onStopAlarm();
    }

    // Prevent back button go back
    useEffect(() => {
        navigation.addListener('beforeRemove', (e) => {
            if (e.data.action.type === "GO_BACK") {
                console.log(e.data.action);
                e.preventDefault();
            }
        });
    }, []);
    
    return (
        <View style={styles.main_container}>
            <Text style={styles.warning_heading}>Take your medicine!</Text>
            <CameraCapture onCaptureUri={onCaptureUri}/>
        </View>
    )
}

const styles = StyleSheet.create({
    main_container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    warning_heading: {
        fontSize: 30,
        color: "red",
    },
})

export default Alarm;