import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Intro from './src/Screens/Intro';
import UserAvator from './src/Components/UserAvator';
import Header from './src/Components/Header';

export default function App() {
  return (
    <View style={styles.container}>
     {/* <Intro/> */}
     <Header/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
