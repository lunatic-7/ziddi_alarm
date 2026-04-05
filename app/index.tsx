
import { askPermission, invokeNotification } from '@/services/notificationService';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, Text, TextInput, View } from "react-native";


export default function Index() {

	const [hour, setHour] = useState("10")
	const [minute, setMinute] = useState("7")

	const onHourChange = (hr: any) => {
		console.log(hr);
		setHour(hr)
	}

	const onMinuteChange = (mint: any) => {
		console.log(mint);
		setMinute(mint)
	}

	// When we come on page, permission is asked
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
			<Text>Set a Daily Alarm</Text>

			<TextInput
				keyboardType='numeric'
				value={hour}
				onChangeText={onHourChange}
			/>

			<TextInput
				keyboardType='numeric'
				value={minute}
				onChangeText={onMinuteChange}
			/>

			<Text>Click the button below to invoke (in-app) notification bro!</Text>
			<Button
				title="Notify"
				onPress={() => invokeNotification(Number(hour), Number(minute))}
			/>

			<Link href="/alarm">Alarm</Link>
		</View>
	);
}
