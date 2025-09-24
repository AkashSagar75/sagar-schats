import React from "react";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";
import Icon from "react-native-vector-icons/Ionicons"; // Ionicons pack
 import { useNavigation } from "@react-navigation/native";
export default function Bottomnavbar() {
     const navigation = useNavigation();
  return (
    <View style={styles.navbar}>
      {/* Home */}
      <TouchableOpacity style={styles.tab} onPress={() => navigation.navigate("Home")}>
        <Icon name="home-outline" size={26} color="#black" />
         
      </TouchableOpacity>

      {/* Search */}
      <TouchableOpacity style={styles.tab} onPress={() => navigation.navigate("Search")}>
        <Icon name="search-outline" size={26} color="#black" />
        
      </TouchableOpacity>

      {/* Post */}
      <TouchableOpacity style={styles.tab} onPress={() => navigation.navigate("Post")}>
        <Icon name="add-circle-outline" size={28} color="#black" />
         
      </TouchableOpacity>

      {/* Message */}
      <TouchableOpacity style={styles.tab} onPress={() => navigation.navigate("Inbox")}>
        <Icon name="chatbubble-ellipses-outline" size={26} color="#black" />
        
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity style={styles.tab} onPress={() => navigation.navigate("Profile")}>
        <Icon name="person-outline" size={26} color="#black" />
         
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#EEEEEE",
    paddingVertical: 8,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 6,
    borderRadius:20,
    shadowRadius:10,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 6,
  },
  tab: {
    alignItems: "center",
  },
  label: {
    color: "black",
    fontSize: 12,
    marginTop: 2,
  },
});
