import { Text, StyleSheet, Image, View, TouchableOpacity, } from "react-native";
import { useNavigation } from "@react-navigation/native";



const SecondCard = ({ name, image, onPress }) => {
  const navigation= useNavigation();

  return (
    <View style={styles.card}>

   
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.text}>{name}</Text>
    </TouchableOpacity>
     </View>
  );
}

 

export default SecondCard;

const styles = StyleSheet.create({
  card: {
    
    flex: 1,                    
    margin: 5,
    backgroundColor: "#eee",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    width: 150,
    height: 150,
    flexDirection: 'column',
    flexWrap: 'nowrap',

    borderWidth:2,
  },
  text: {
    fontSize: 15,
    textAlign: "center",
    marginTop: 5,
  
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 20,
    justifyContent:'center',
    alignSelf: 'center'
  },
});

