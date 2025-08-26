import { StyleSheet, Text, View, ActivityIndicator, Pressable } from 'react-native'


const Loading = (props) => {
  return (
    <View style={styles.container}>
        <Pressable 
        onPress={()=> props.changeIsLoading()}
        style={[{} ,styles.closeButtonContainer]}>
             <Text style={styles.closeButton}>X</Text>
        </Pressable>
       
        <ActivityIndicator size={'large'} color={'blue'}/>
      <Text style= {styles.loginText}> {props.name}Loading</Text>

    </View>
  )
}

export default Loading

const styles = StyleSheet.create({
container: {
    flex: 1,
    position: 'absolute',
    backgroundColor: 'tomato',
    height: '100%',
    width: '100%',
    alignItems: 'center',
  
   justifyContent: 'center'
   
    
},

loginText: {
    fontWeight: 'bold',
    fontSize: 16,
    justifyContent: 'center',
    alignContent: 'center'

    
},

closeButton: {
    //backgroundColor: "white",
    fontSize: 16,
    fontWeight: 'bold',
    color: "white",
    
    
    
},
closeButtonContainer: {
    backgroundColor: "black",
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    position: 'absolute',
    top: 40,
    right: 10,
   

},
}
)