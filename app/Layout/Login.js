 import React, { useState, useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  Alert,
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Animated,
  Easing
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "../Css/home";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 50,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    Alert.alert("Success", `Logged in as ${email}`);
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
        <View 
    style={styles.container}>
          <Animated.View 
            style={[
              styles.card, 
              { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
            ]}
          >
            <Image  
            style={styles.image}
              source={require('../Css/images/login.png')}
              resizeMode="contain"
            />

            <Text style={styles.title}>Login</Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Text style={styles.forgottitle}>Forgot Password?</Text>

            <TouchableOpacity 
              activeOpacity={0.8} 
              style={styles.button} 
              onPress={handleLogin}
            >
              <Text style={styles.buttonText}
               onPress={()=> navigation.navigate('Homescreen')}
              > Sign In</Text>
            </TouchableOpacity>

            <View style={styles.row}>
              <Text style={styles.small}>Don't have account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.links}>Register</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
