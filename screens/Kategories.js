import { ActivityIndicator, FlatList, StyleSheet, View, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import UserCard from '../components/UserCard'
import { useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { getFirstCategories } from '../api'

function Kategories() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getFirstCategories());
  }, [dispatch]);

  const { data, isLoading, base_url } = useSelector(state => state.firstCategories);

const renderUser = ({ item }) => (
  <TouchableOpacity
    onPress={() => navigation.navigate("KategoriesSec", { categoryId: item.id })}
    activeOpacity={0.8}
    style={{ flex: 1 }}
  >
    <UserCard
      name={item.title}
      image={`${base_url}${item.img_url}`}
    />
  </TouchableOpacity>
);


  return (
    <View style={{ flex: 1 , margin: 15,}}>
      <View style={{ justifyContent: 'center', margin: 30 }}>
        {isLoading ? (
          <ActivityIndicator size="large" />
        ) : (
          <FlatList
            numColumns={2}
            data={data || []}
            renderItem={renderUser}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </View>
  )
}

export default Kategories

const styles = StyleSheet.create({

})
