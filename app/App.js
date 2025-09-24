 import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Navbar from "./Layout/Navbar";
import Login from "./Layout/Login";
import Register from "./Layout/Register";
import Homescreen from "./Screen/Homescreen";
import Inbox from "./Components/Massage/Inbox";
import ChatRoom from "./Components/Massage/ChatRoom";
import Profile from "./Components/Profile/Profile";

const Stack = createNativeStackNavigator(); // ✅ Capital S

export default function App() {
  return (
    <NavigationContainer style={styles.container}>
      <Stack.Navigator screenOptions={{ headerShown: false }} 
        >
         
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Navbar" component={Navbar} />
        <Stack.Screen name ="Homescreen" component={Homescreen}/>
         <Stack.Screen name = "Inbox" component={Inbox}/>
          <Stack.Screen name = "ChatRoom" component={ChatRoom}/>
           <Stack.Screen name="Profile" component={Profile}/>
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
     marginBottom:20,
      marginTop:20,
  },
});
