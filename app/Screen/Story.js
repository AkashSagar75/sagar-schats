import React from 'react'
 import {Text, View, Image, StyleSheet,ScrollView} from 'react-native'
  import Header from './Header';
export default function Story() {
     const stories = [
    { id: 1, name: "Akash", img: "https://randomuser.me/api/portraits/men/1.jpg" },
    { id: 2, name: "Sagar", img: "https://randomuser.me/api/portraits/women/2.jpg" },
    { id: 3, name: "Rahul", img: "https://randomuser.me/api/portraits/men/3.jpg" },
    { id: 4, name: "Priya", img: "https://randomuser.me/api/portraits/women/4.jpg" },
    { id: 5, name: "Aman", img: "https://randomuser.me/api/portraits/men/5.jpg" },
  ];
  return (
    <> 
    
      <View style={styles.storyContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {stories.map((story) => (
          <View key={story.id} style={styles.story}>
            <Image source={{ uri: story.img }} style={styles.image} />
            <Text style={styles.name}>{story.name}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
      
    </>
  )
}
const styles = StyleSheet.create({
  storyContainer: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: "#fff",
  },
  story: {
    alignItems: "center",
    marginRight: 14,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 35, // round
    borderWidth: 3,
    borderColor: "#FF004D", // Insta red
  },
  name: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "500",
    color: "#111",
    textAlign: "center",
  },
});