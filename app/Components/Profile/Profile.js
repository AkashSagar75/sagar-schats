 import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet,Dimensions, StatusBar ,Image, FlatList} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
const { width } = Dimensions.get('window');

export default function Profile() {
  const navigation = useNavigation();

   const Data = {
  posts: [
    { id: 1, name: "My First Post", image: "https://via.placeholder.com/300" },
    { id: 2, name: "Vacation", image: "https://via.placeholder.com/300/ff7f7f" },
    { id: 3, name: "Foodie", image: "https://via.placeholder.com/300/7f7fff" },
    { id: 4, name: "Work Setup", image: "https://via.placeholder.com/300/7fff7f" },
  ],

  reels: [
    { id: 1, name: "Dance Reel", video: "https://sample-videos.com/video123/mp4/240/big_buck_bunny_240p_1mb.mp4" },
    { id: 2, name: "Travel Reel", video: "https://sample-videos.com/video123/mp4/240/big_buck_bunny_240p_2mb.mp4" },
  ],

  tagged: [
    { id: 1, name: "Friend's Post", image: "https://via.placeholder.com/300/ffa07a" },
    { id: 2, name: "Collab Pic", image: "https://via.placeholder.com/300/20b2aa" },
  ]
};
 const [activeTab, setActiveTab] = useState("posts");

  return (
    <View style={styles.container}>
      

      {/* Top bar */}
      <View style={styles.top_part_profile}>
        <TouchableOpacity onPress={() => navigation.navigate('Homescreen')}>
          <Ionicons name="chevron-back" color="#000" size={26} />
        </TouchableOpacity>
        <Text style={styles.username}>User Name</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={24} color="#000" />
        </TouchableOpacity>
      </View>
        <View style={styles.profile}>
          <Image
            source={{ uri: 'https://via.placeholder.com/150' }}
            style={styles.profile_image}
          />
          <View style={styles.following_part}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>54</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>2000</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>54</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>
        </View>

        {/* Edit Profile */}
        <View style={styles.edit_profile}>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
        

       
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  top_part_profile: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  username: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 15,
    color: '#333',
  },
  
   profile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    paddingVertical: 20,
  },
  profile_image: {
    width: width * 0.25, // 25% of screen width
    height: width * 0.25,
    borderRadius: (width * 0.25) / 2, // Circular image
  },

  following_part: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    marginLeft: 15,
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: width * 0.045,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: width * 0.035,
    color: '#666',
  },

  // Edit profile button
  edit_profile: {
    paddingHorizontal: width * 0.05,
    marginTop: 10,
  },
  editButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingVertical: 8,
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: width * 0.04,
    fontWeight: '600',
  },
});
