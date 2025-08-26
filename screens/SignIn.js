import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'

const SignIn = () => {
  return (
    <>
    <View style={styles.header}>
      <Text style={styles.title}> Welcome!</Text>
    </View>
    <View style={styles.subContainer}>
        
        <TextInput style={styles.textInput} placeholder='Enter your name'></TextInput>
        <TextInput style={styles.textInput} placeholder='Enter your email'></TextInput>
       
        <TextInput style={styles.textInput} 
        secureTextEntry={true }
        placeholder='Create a password'></TextInput>
    </View> 
    
    <View style={styles.butonContainer}>
        <TouchableOpacity style={styles.logbuton}>
            <Text style={styles.textlog}> Sign In </Text>
        </TouchableOpacity>
    </View>
    <View>
        <View style={styles.continueText}>
        <Text > -Or Continue With- </Text>
        </View>
        <View style={styles.imageRow}>
        
           <Image style={styles.buton}
           source={require('../assets/image/gooe.png')}/>
            <Image style={styles.buton}
           source={require('../assets/image/apple.png')}/>
            <Image style={styles.buton}
           source={require('../assets/image/facebook.png')}/>

    </View>
      
        
        
    </View>

    <View style={styles.rowalt}>
        <Text> Already you have a acoount </Text>
        <Pressable style={styles.signbuton}> 
            <Text style={{fontWeight: 'bold', color: '#FF1744', borderBottomWidth: 0.5}}> Log In </Text>
        </Pressable>
    </View>
    </>
  )
}

export default SignIn

const styles = StyleSheet.create({
    title:{
        fontSize: 40,
        fontWeight: 'bold',
    },
    header: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 90,
      
    },
    textInput:{
        borderWidth: 2,
        borderRadius: 10,
        fontSize: 18,
        height: 50,
        width: '90%',
        margin: 15,
       
    },
 

    subContainer:{ 
        justifyContent: 'center',
        alignItems:'center',
         marginTop: 150,
    },
    textpassword: { 
     flexDirection: 'row',
     justifyContent: 'flex-end',
     alignItems: 'center',
     alignSelf: 'flex-end',
     marginTop:10,
     width: '38%',
     height: 32,
     borderRadius: 20,

    },
    text: {
       fontSize: 20,
    },
    textp:{
        fontSize: 15,
        textAlign: 'center',
        fontWeight: 'bold',
        color: '#FF1744'
        
    },
    logbuton:{
        borderRadius: 10,
        width: '100%',
        height: '50',
        borderWidth: 2,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center' , backgroundColor: '#FF1744'
    },
    butonContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        margin: 30,
      
    },
    rowalt:{
        margin: 30,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-evenly'
        
        
    },
    buton:{
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50
      
    },
    imageRow:{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        alignSelf: 'center',
       
        width: '60%'
        

    }, 
    continueText:
    {
    
      justifyContent: 'center',
      alignSelf: 'center',
      margin: 20,
    },
    signbuton: {
      
        borderRadius: 10,
    }
   
    
})