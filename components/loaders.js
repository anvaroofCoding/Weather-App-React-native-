import LottieView from 'lottie-react-native'
import { StyleSheet, View } from 'react-native'

const Loaders = () => {
	return (
		<View style={styles.container}>
			<LottieView
				source={require('../assets/Loading.json')}
				autoPlay
				loop
				style={styles.lottie}
			/>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: 'white',
	},
	lottie: {
		width: 120,
		height: 120,
	},
	text: {
		fontSize: 24,
		color: 'white',
	},
})

export default Loaders
