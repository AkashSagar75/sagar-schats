 import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");
const isSmallScreen = width < 360;
const isTablet = width >= 768 && width < 1024;
const isLargeScreen = width >= 1024;

const dynamicFont = (small, medium, tablet, large) => {
  if (isSmallScreen) return small;
  if (isTablet) return tablet;
  if (isLargeScreen) return large;
  return medium;
};

export default function Register({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    Alert.alert("Success", `Account created for ${name}`);
    navigation.navigate("Login"); // ✅ Register ke baad Login pe bhej do
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <View style={styles.card}>
           
             <Image  
                        style={styles.image}
                          source={require('../Css/images/login.png')}
                          resizeMode="contain"
                        />
            <Text style={styles.title}>Create Account</Text>
           
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
            />

            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
              <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>

            <View style={styles.row}>
              <Text style={styles.small}>Already have an account?</Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.link}> Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
     flex: 1,
     backgroundColor: "#71C9CE",
     justifyContent: "center",
     alignItems: "center",
     paddingHorizontal: isSmallScreen ? 10 : isTablet ? 40 : 20,
     paddingVertical: isSmallScreen ? 12 : 20,
   },
 
   card: {
     width: "100%",
     maxWidth: isLargeScreen ? 600 : isTablet ? 500 : 420,
     backgroundColor: "#CBF1F5",
     borderRadius: 20,
     padding: isSmallScreen ? 14 : isTablet ? 28 : 20,
     shadowColor: "#000",
     shadowOpacity: 0.15,
     shadowRadius: 12,
     elevation: 6,
     borderWidth: 1,
     borderColor: "rgba(255,255,255,0.4)",
   },
 
   title: {
     fontSize: dynamicFont(20, 24, 28, 32),
     fontWeight: "700",
     textAlign: "center",
     marginBottom: 14,
     color: "#111827",
     letterSpacing: 0.5,
   },
 
 
   input: {
     height: Platform.OS === "ios" ? 44 : 48,
     borderWidth: 1,
     borderColor: "#d1d5db",
     borderRadius: 12,
     paddingHorizontal: 14,
     backgroundColor: "#fff",
     fontSize: dynamicFont(13, 15, 16, 18),
     marginBottom: dynamicFont(10, 14, 16, 20),
     shadowColor: "#000",
     shadowOpacity: 0.05,
     shadowRadius: 4,
     elevation: 2,
   },
   image: {
  width: 90,
  height: 90,
  alignSelf: "center",
  marginBottom: 20,
   backgroundColor:"#CBF1F5",
  borderRadius: 45,   // circle banane ke liye (optional)
  shadowColor: "#000",
  shadowOpacity: 0.2,
  shadowRadius: 6,
  elevation: 5,       // Android shadow
},
  button: {
    height: dynamicFont(44, 48, 52, 56),
    borderRadius: 12,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: dynamicFont(14, 16, 18, 20),
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
  },
  small: {
    fontSize: 14,
    color: "#374151",
  },
  link: {
    color: "#2563eb",
    fontWeight: "600",
  },
});
