import React from 'react'
 import { View , Text, TouchableOpacity, StyleSheet} from 'react-native'
  import Icon from "react-native-vector-icons/Ionicons";
  import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Header() {
  return (
    <>
      <View style={styles.header}>
        <View style={styles.logo}>
            <Text size={49} >Sagar'sChats</Text>

        </View> 
        <View  style={styles.side}>
            <TouchableOpacity>
                
                  <Icon name="heart-outline" size={30} color="#black" />
            </TouchableOpacity>
            <TouchableOpacity>
                 <MaterialCommunityIcons name="camera-wireless" color="#blcak" size={30} />
  
            </TouchableOpacity>

        </View>


      </View>
    </>
  )
}
   const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between", // left & right
    alignItems: "center",
    paddingHorizontal: 16,
   borderRadius:15,
   shadowRadius:10,
    backgroundColor: "#EEEEEE",
    position: "absolute",
     
   
     
    zIndex: 10, // always on top
    marginTop:30
  },
    side: {
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  gap: 20, // icons ke beech ka gap (React Native 0.71+)
  marginTop: 10,
   marginBottom:10
},
  logo: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },
  iconButton: {
    padding: 6,
  },
});
