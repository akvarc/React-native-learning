import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BottomElement from '../assets/BottomElement'

const Intro = () => {
  return (
    <View>
      <Image style={styles.img}  source={require("../assets/Logo.png")}/>
      <BottomElement style={styles.bottomElement}/>
    </View>
  )
}

export default Intro

const styles = StyleSheet.create({
    img:{ 
        resizeMode:"contain",
        height:100,
        width:100,
        flex:1,

    },
bottomElement : {
    position:"absolute",
    bottom:0,
    right:0,
    left:60


}})