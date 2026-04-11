import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from "react";
import { Button, Image, Pressable, StyleSheet, Text, View } from "react-native";

const CameraCapture = ({onCaptureUri} : any) => {

    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();

    const ref = useRef<CameraView>(null);
    const [uri, setUri] = useState<string | null>(null);
    const [openCamera, setOpenCamera] = useState<boolean>(false);

    // Camera related code
    if (!permission) {
        // Camera permissions are still loading.
        return <View />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="grant permission" />
            </View>
        );
    }

    function toggleFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    const takePicture = async () => {
        const photo = await ref.current?.takePictureAsync();
        if (photo?.uri) {
            setUri(photo.uri);
            setOpenCamera(false)
            console.log("Uri of Image: ", photo?.uri);
        }
    };

    const renderPicture = (uri: string) => {

        return (
            <View>
                <Image
                    source={{ uri }}
                    style={{ width: 300, aspectRatio: 1 }}
                />
                {uri && <Button
                    title="Validated! You can go back now."
                    onPress={() => onCaptureUri(uri)}
                />}
            </View>
        );
    };

    const renderCamera = () => {
        return (
            <View style={styles.cameraContainer}>
                <CameraView
                    style={styles.camera}
                    ref={ref}
                    facing={facing}
                    mute={false}
                    responsiveOrientationWhenOrientationLocked
                />
                <View style={styles.shutterContainer}>
                    <Pressable onPress={takePicture}>
                        {({ pressed }) => (
                            <View
                                style={[
                                    styles.shutterBtn,
                                    {
                                        opacity: pressed ? 0.5 : 1,
                                    },
                                ]}
                            >
                                <View
                                    style={[
                                        styles.shutterBtnInner,
                                        {
                                            backgroundColor: "white",
                                        },
                                    ]}
                                />
                            </View>
                        )}
                    </Pressable>
                    <Pressable onPress={toggleFacing}>
                        <FontAwesome6 name="rotate-left" size={32} color="white" />
                    </Pressable>
                </View>
            </View>
        );
    };

    return (
        <>
            <Button
                title="Take Medicine Photo"
                onPress={() => setOpenCamera(true)}
            />
            {uri && renderPicture(uri)}
            {openCamera && renderCamera()}
        </>
    )
}

const styles = StyleSheet.create({
    // Camera related styles
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    cameraContainer: StyleSheet.absoluteFillObject,
    camera: StyleSheet.absoluteFillObject,
    shutterContainer: {
        position: "absolute",
        bottom: 44,
        left: 0,
        width: "100%",
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 30,
    },
    shutterBtn: {
        backgroundColor: "transparent",
        borderWidth: 5,
        borderColor: "white",
        width: 85,
        height: 85,
        borderRadius: 45,
        alignItems: "center",
        justifyContent: "center",
    },
    shutterBtnInner: {
        width: 70,
        height: 70,
        borderRadius: 50,
    },
})

export default CameraCapture;