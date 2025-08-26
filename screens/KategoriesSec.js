import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSecondCategories } from '../api';
import { useNavigation } from '@react-navigation/native'
import SecondCard from '../components/SecondCard';

function KategoriesSec() {
  const first_category_id = 66; 

  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getSecondCategories({ first_category_id })); 
  }, [dispatch, first_category_id]);

  const { data, isLoading, base_url } = useSelector(
    (state) => state.secondCategories
  );

const renderSecond = ({ item }) => (
  <SecondCard
    name={item.title}
    image={`${base_url ?? ''}${item.img_url}`}
    onPress={() => {
      console.log(' Gidilen ekran: ProductList, category_id:', item.id);
      navigation.navigate('ProductList', { category_id: item.id }); 
    }}
  />
);

  return (
    <View style={{ flex: 1, margin:45 }}>
      {isLoading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          numColumns={2}
          data={data}
          renderItem={renderSecond}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </View>
  );
}


export default KategoriesSec

const styles = StyleSheet.create({

})