import { StyleSheet, Text, View } from "react-native";
import React from "react";
import BackIcon from "./BackIcon";
import UserAvator from "./UserAvator";
import { vs } from "react-native-size-matters";

const Header = () => {
  return (
    <View style={styles.st}>
      <View style={styles.st}>
        <BackIcon />
        <UserAvator />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  st: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
  
  },
});
