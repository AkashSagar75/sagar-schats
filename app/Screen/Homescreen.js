 import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import Bottomnavbar from "../Layout/Bottomnavbar";
const stories = [
  { id: "1", name: "Your Story", image: "https://picsum.photos/200" },
  { id: "2", name: "John", image: "https://picsum.photos/201" },
  { id: "3", name: "Emma", image: "https://picsum.photos/202" },
  { id: "4", name: "Alex", image: "https://picsum.photos/203" },
  { id: "5", name: "Sophia", image: "https://picsum.photos/204" },
  { id: "1", name: "Your Story", image: "https://picsum.photos/200" },
  { id: "2", name: "John", image: "https://picsum.photos/201" },
  { id: "3", name: "Emma", image: "https://picsum.photos/202" },
  { id: "4", name: "Alex", image: "https://picsum.photos/203" },
  { id: "5", name: "Sophia", image: "https://picsum.photos/204" },
];

const posts = [
  {
    id: "1",
    user: "John",
    userImage: "https://picsum.photos/210",
    postImage: "https://picsum.photos/600/400",
    likes: 120,
    caption: "Beautiful day 🌸",
  },
  {
    id: "2",
    user: "Emma",
    userImage: "https://picsum.photos/211",
    postImage: "https://picsum.photos/601/400",
    likes: 200,
    caption: "Nature vibes 🍃",
  },
];

export default function Homescreen() {
  return (
    <>
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ flex: 1 }}>
         <View style={styles.header}>
        <Text style={styles.logo}>Sagar'sChats</Text>
        <View style={styles.headerIcons}>
          <Feather name="heart" size={24} color="black" style={styles.icon} />
          <Ionicons name="chatbubble-outline" size={24} color="black" />
        </View>
      </View>
      <View style={styles.storyContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {stories.map((story) => (
            <View key={story.id} style={styles.story}>
              <Image source={{ uri: story.image }} style={styles.storyImage} />
              <Text style={styles.storyText}>{story.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
        <FlatList
           
          
          contentContainerStyle={{ paddingBottom: 0 }}
           
        
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.post}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <Image
                source={{ uri: item.userImage }}
                style={styles.postUserImage}
              />
              <Text style={styles.postUser}>{item.user}</Text>
            </View>

            {/* Post Image */}
            <Image source={{ uri: item.postImage }} style={styles.postImage} />

            {/* Post Actions */}
            <View style={styles.postActions}>
              <View style={styles.leftActions}>
                <Feather name="heart" size={24} color="black" />
                <Feather
                  name="message-circle"
                  size={24}
                  color="black"
                  style={{ marginLeft: 15 }}
                />
                <Feather
                  name="send"
                  size={24}
                  color="black"
                  style={{ marginLeft: 15 }}
                />
              </View>
              <Feather name="bookmark" size={24} color="black" />
            </View>

            {/* Post Info */}
            <Text style={styles.likes}>{item.likes} likes</Text>
            <Text style={styles.caption}>
              <Text style={{ fontWeight: "bold" }}>{item.user} </Text>
              {item.caption}
            </Text>
          </View>
        )}
      />
      </View>

       
      <Bottomnavbar />
    </SafeAreaView>
     
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "black",
    alignItems: "center",
     marginTop:10,
    
  },
  logo: { fontSize: 22, fontWeight: "bold" },
  headerIcons: { flexDirection: "row" },
  icon: { marginRight: 15 },

  storyContainer: { borderBottomWidth: 0.5, borderBottomColor:
     "#ddd",
    paddingBottom:3,
  paddingTop:3 },
  story: { alignItems: "center", marginHorizontal: 8 },
  storyImage: { width: 60, height: 60, borderRadius: 30, borderWidth: 2, borderColor: "#ff8501" },
  storyText: { fontSize: 12, marginTop: 4 },

  post: { marginBottom: 20, 
    height:"100"
  },

  postHeader: { flexDirection: "row", alignItems: "center", padding: 10 },
  postUserImage: { width: 35, height: 35, borderRadius: 18, marginRight: 10 },
  postUser: { fontWeight: "bold" },
  postImage: { width: "100%", height: 300 },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
  },
  leftActions: { flexDirection: "row" },
  likes: { fontWeight: "bold", marginLeft: 10 },
  caption: { marginLeft: 10, marginTop: 2 },
});
