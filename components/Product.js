import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'


class Product extends React.Component{
    
    render() {
        const {id, title, image, price, text}= this.props.products
        return(
            <View style={{borderWidth: 1, borderRadius: 10, padding: 5, margin: 0, justifyContent: 'center',}}>
                <Image style={{width: 200, height: 250,}} source={image}/>

                <Text style={{justifyContent: 'center', alignSelf: 'center', flexDirection: 'row', margin: 7, borderWidthColor: 'red', fontSize: 22,}}>{title}</Text>

                

            </View>
        )
    }
}
export default Product;
const styles = StyleSheet.create({})