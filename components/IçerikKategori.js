import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'

const IçerikKategori = () => {
  return (
    <View style={styles.container}>
      <View style={styles.kategoriContainer}>
        <Image source={require('../assets/image/facebook.png')}/>

      </View>
    </View>
  )
}

export default IçerikKategori

const styles = StyleSheet.create({})