import React from 'react'
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native'
 import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import { ScrollView, TextInput } from 'react-native-web';
 export default function ChatRoom() {
   const navigation = useNavigation()
  return (
    <>
      <View style ={style.Chat_Container}>
        <View
        style={style.ChatTop}
        >
           <TouchableOpacity>
            <Ionicons name ="chevron-back" 
            color="#000" size={26}
            onPress= {()=>navigation.navigate('Inbox')}
            />

            
           </TouchableOpacity>
           <Text>
            er_sagar75
           </Text>
            <View style={style.callpart}>
  <TouchableOpacity>
    <MaterialIcons name="wifi-calling-3" color="#000" size={24} />
  </TouchableOpacity>
  <TouchableOpacity>
    <Octicons name="device-camera" color="#000" size={24} />
  </TouchableOpacity>
</View>
        </View>
        <ScrollView  showsVerticallIndicator= {false}
          style={style.ChatRoom}
          >
            <View style={style.chatBox}>
        <Text style={style.myMessage}>Hey {name} 👋</Text>
        <Text style={style.otherMessage}>Hello! How are you?</Text>
        <Text style={style.myMessage}>Hey {name} 👋</Text>
        <Text style={style.otherMessage}>Hello! How are you?</Text>
        <Text style={style.myMessage}>Hey {name} 👋</Text>
        <Text style={style.otherMessage}>Hello! How are you?</Text>
        <Text style={style.myMessage}>Hey {name} 👋</Text>
        <Text style={style.otherMessage}>Hello! How are you?</Text>
        <Text style={style.myMessage}>Hey {name} 👋</Text>
        <Text style={style.otherMessage}>Hello! How are you?</Text>
        <Text style={style.myMessage}>Hey {name} 👋</Text>
        <Text style={style.otherMessage}>Hello! How are you?</Text>
        <Text style={style.myMessage}>Hey {name} 👋</Text>
        <Text style={style.otherMessage}>Hello! How are you?</Text>
      </View>

        </ScrollView>
         <View style={style.messageInputContainer}>
  <TextInput
    style={style.messageInput}
    placeholder="Write a message..."
    multiline={true}       // multiple lines allowed
  />
  <TouchableOpacity style={style.sendButton}>
    <Ionicons name="send" size={24} color="#fff" />
  </TouchableOpacity>
</View>
      </View>
    </>
  )
}
const style = StyleSheet.create({
   Chat_Container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  ChatTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#e5e7eb",
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
  },
   callpart: {
  flexDirection: "row",           
  justifyContent: "space-between",  
  alignItems: "center",          
  width: 80,                      
},
messageInputContainer: {
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderTopWidth: 0.5,
  borderTopColor: "#d1d5db",
  backgroundColor: "#fff",
},

messageInput: {
  flex: 1,
  backgroundColor: "#f3f4f6",
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 20,
  fontSize: 15,
  color: "#111827",
},

sendButton: {
  marginLeft: 8,
  backgroundColor: "#2563eb",
  padding: 10,
  borderRadius: 20,
  justifyContent: "center",
  alignItems: "center",
},

  ChatRoom: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },

  chatBox: {
    flexDirection: "column",
    padding: 10,
  },

  myMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#DCF8C6", // light green bubble
    padding: 10,
    borderRadius: 12,
    marginVertical: 5,
    maxWidth: "75%",
  },

  otherMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#E5E5EA", // light gray bubble
    padding: 10,
    borderRadius: 12,
    marginVertical: 5,
    maxWidth: "75%",
  },
})