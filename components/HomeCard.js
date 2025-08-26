import { useNavigation } from "@react-navigation/native"
import { TouchableOpacity, Image, View, Text, StyleSheet } from "react-native";

const HomeCard = (props)=>{
    const navigation= useNavigation();

    return(
       <TouchableOpacity style={styles.card} onPress={()=> navigation.navigate('Kategories') }>
        <View>
            <Image
            source={{uri: props.image}}
            style={styles.image}
            />
            <Text style={styles.text}>
                {props.name}
            </Text>
        </View>

       </TouchableOpacity>
    )
}
export default HomeCard;
const styles = StyleSheet.create({
  card: {
    width: 350,             
    height: 240,
    flex: 1,
    backgroundColor: "#eee",
    alignSelf: "center",
    padding: 4,
    
    
  },
  text: {
    fontSize: 15,
    textAlign: "center",
    marginTop: 5,
  },
  image: {
    width: 320,              
    height: 210,             
    resizeMode: "contain",   // orantı için
    alignSelf: "center",
    borderRadius: 40,
    
  },
});