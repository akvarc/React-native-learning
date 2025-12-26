import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'

const BackIcon = () => {
  return (
    <View style={styles.back}>
      <Text>23</Text>      
    </View>
  )
}

export default BackIcon

const styles = StyleSheet.create({
    back:{
        backgroundColor:"grey",
        borderRadius:s(20),
        width:s(20),
        height:s(20),
        justifyContent:"center",
        alignContent:"center",
        flexDirection:"row"
    }
})