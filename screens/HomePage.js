import { StyleSheet, Text, View, FlatList, TextInput, ActivityIndicator, } from 'react-native'
import React, { useEffect, useState } from 'react'

import HomeCard from '../components/HomeCard';
import { useDispatch , useSelector } from 'react-redux';
import { getSliders } from '../api';



const HomePage = () => {


  const dispatch= useDispatch();

  useEffect(()=>{
    dispatch(getSliders());
  } ,[dispatch]);
  
  const {data, loading, base_url}= useSelector(state=> state.HomePage)

  

  const renderHome= ({item})=> (
    <HomeCard name={item.title}
     image={`${base_url}${item.img_url}`} 
    />
  );

 
  return (
    <View style={{flex:1, margin:20}} >
      <View style={{ justifyContent: 'center', margin: 30 }}>
        
        <View style={styles.TextInput}>
          <TextInput
          placeholder='ARA'>
          </TextInput>
        </View>

        {  
        loading? (
          <ActivityIndicator/>
        ): ( 
        <FlatList
        
        data={data }
        renderItem={renderHome}
        keyExtractor={(item)=> item.id.toString()}
       

                  
        />)}
      </View>
    </View>
  )
}

export default HomePage

const styles = StyleSheet.create({
  TextInput:{
    width: '100%',
    height: 45,
    borderWidth: 2,
   
 
    borderRadius: 5,
  }
})