import { useEffect, useState } from 'react'
import Loaders from './components/loaders'
import Weather from './components/weather'

import axios from 'axios'
import * as Location from 'expo-location'
import { Alert } from 'react-native'

export default function App() {
	const [isLoading, setIsLoading] = useState(true)
	const [location, setLocation] = useState(null)

	// https://api.openweathermap.org/data/2.5/weather?lat=41.2646&lon=69.2163&appid=a84ea4064d9739305f435d49f21ee15e

	const API_KEY = 'a84ea4064d9739305f435d49f21ee15e'

	const getLocation = async () => {
		try {
			const { status } = await Location.requestForegroundPermissionsAsync()
			if (status !== 'granted') {
				Alert.alert('Permission to access location was denied')
				return
			}
			const {
				coords: { latitude, longitude },
			} = await Location.getCurrentPositionAsync({})
			const { data } = await axios.get(
				`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
			)
			setLocation(data)
			console.log(latitude, longitude)
			console.log(data)
			setIsLoading(false)
		} catch (error) {
			console.log(error)
			Alert.alert("I can't find your current")
		}
	}

	const setWaether = async query => {
		const { data } = await axios.get(
			`https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`
		)
		setLocation(data)
		console.log(latitude, longitude)
		console.log(data)
		setIsLoading(false)
	}

	useEffect(() => {
		getLocation()
	}, [])
	return isLoading ? (
		<Loaders />
	) : (
		<Weather
			temp={location.main.temp}
			name={location.name}
			condition={location?.weather[0].main}
			setWaether={setWaether}
		/>
	)
}
