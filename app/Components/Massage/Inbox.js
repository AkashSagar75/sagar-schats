 import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity ,Image} from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import { ScrollView, TextInput } from 'react-native-web';
import { useNavigation } from '@react-navigation/native';


export default function Inbox() {
  const Data = [
  {
    id: 1,
    name: "Akash Sagar",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    message: "Hi dear 👋",
  },
  {
    id: 2,
    name: "Rohit Kumar",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    message: "Let's catch up soon 🚀",
  },
  {
    id: 3,
    name: "Neha Sharma",
    image: "https://randomuser.me/api/portraits/women/26.jpg",
    message: "How are you? 😊",
  },
  {
    id: 4,
    name: "Anjali Gupta",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    message: "See you tomorrow ❤️",
  },
];
 const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.top_header}>
        {/* Back Button */}
        <TouchableOpacity>
          <Ionicons name="chevron-back" color="#000" size={26} 
          onPress = {()=> navigation.navigate('Homescreen')

          }/>
        </TouchableOpacity>

        {/* Username */}
        <Text style={styles.username}>er_sagar75</Text>

        {/* Edit / New Message */}
        <TouchableOpacity>
          <Feather name="edit" color="#000" size={22} />
        </TouchableOpacity>
      </View>
       <View style={styles.searchPart}>
        <TextInput
        style={styles.input}
         placeholder='saerch'
        />
       </View>
       <ScrollView 
        
          showsVerticalScrollIndicator={false}
          style={styles.InboxContainer}
       >
        
        {Data.map((index)=>(
           <View style={styles.inboxUser}
            key={index.id}
           >
            <Image
            source = {{uri:index.image}}
            style={styles.inboxImage}
            />
            <TouchableOpacity style={styles.namepart}
            onPress={()=>navigation.navigate('ChatRoom', {Userid: index.id})}>
              <Text>{index.name}</Text>
              <Text>{index.message}</Text>

            </TouchableOpacity>

           </View>
        ))}
       </ScrollView>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // 🔹 Top Header
  top_header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 0.6,
    borderBottomColor: "#d1d5db",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    backgroundColor: "#fff",
  },

  username: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  // 🔹 Search Box Container
  searchPart: {
    marginVertical: 12,
    marginHorizontal: 14,
  },

  // 🔹 Search Input
  input: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    fontSize: 15,
    color: "#111827",

    // Shadow
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
   InboxContainer: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#fff",
  },
  inboxUser: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#e5e7eb", // light gray line
  },
  inboxImage: {
    width: 50,
    height: 50,
    borderRadius: 25, // round profile
    marginRight: 12,
  },
  namepart: {
    flex: 1,
    justifyContent: "center",
  },
  username: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  message: {
    fontSize: 14,
    color: "#6b7280", // gray text
    marginTop: 2,
  },
});

