 import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Navbar({ onLogin }) {
  return (
    <View style={styles.navbar}>
      {/* Left side - Logo / App Name */}
      <Text style={styles.logo}>MyApp</Text>

      {/* Right side - Menu Items */}
      <View style={styles.menu}>
        <TouchableOpacity>
          <Text style={styles.menuItem}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.menuItem}>About</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onLogin}>
          <Text style={styles.menuItem}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row", // row me items
    justifyContent: "space-between", // left & right side
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: "#111827", // dark background
    elevation: 4, // shadow Android
    shadowColor: "#000", // shadow iOS
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },
  menu: {
    flexDirection: "row",
  },
  menuItem: {
    marginLeft: 18,
    fontSize: 16,
    color: "#fff",
    fontWeight: "500",
  },
});
