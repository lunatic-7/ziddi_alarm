import { cancelAllNotifications } from "@/services/notificationService";
import { useNavigation, useRouter } from "expo-router";
import { useEffect } from "react";
import { Button, StyleSheet, Text, View } from "react-native";


const Alarm = () => {

    const navigation = useNavigation()
    const router = useRouter()

    // Prevent back button go back
    useEffect(() => {
        navigation.addListener('beforeRemove', (e) => {
            if (e.data.action.type === "GO_BACK") {
                console.log(e.data.action);
                e.preventDefault();
            }
        });
    }, []);

    const onStopAlarm = () => {
        cancelAllNotifications();
        router.push("/");
    }

    return (
        <View style={style.main_container}>
            <Text style={style.warning_heading}>Take your medicine!</Text>
            <Button
                title="Go Back"
                onPress={onStopAlarm}
            />
        </View>
    )
}

const style = StyleSheet.create({
    main_container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    warning_heading: {
        fontSize: 30,
        color: "red",
    }
})

export default Alarm;