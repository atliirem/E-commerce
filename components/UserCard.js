import { Text, StyleSheet, Image, View, TouchableOpacity, } from "react-native";
import { useNavigation } from '@react-navigation/native'

const UserCard = (props) => {
    const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={()=> navigation.navigate('KategoriesSec')}>
     
    <View style={styles.card}>

      <Image 
        source={{ uri: props.image }} 
        style={styles.image} 
      />
      <Text style={styles.text}>{props.name}</Text>
    
    </View>
    </TouchableOpacity>

  );
};

export default UserCard;

const styles = StyleSheet.create({
  card: {
    
    flex: 1,                    
    margin: 5,
    backgroundColor: "#eee",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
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