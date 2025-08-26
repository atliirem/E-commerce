import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";

export default function Product({ products }) {
  const { id, title, image, price, text } = products;
  const navigation = useNavigation();

  return (
    <View style={{ borderWidth: 1, borderRadius: 10, padding: 5 }}>
      <Image style={{ width: 200, height: 250 }} source={image} />

      <Text style={{ fontSize: 22, margin: 7, alignSelf: "center" }}>
        {title}
      </Text>

      <Text style={{ fontSize: 20, color: "red", alignSelf: "center" }}>
        {price}
      </Text>

      <TouchableOpacity
        style={{
          alignSelf: "center",
          borderWidth: 2,
          margin: 2,
          padding: 2,
          borderColor: "black",
        }}
        onPress={() => navigation.navigate("ProductDetailScreen", { productId: id })}
      >
        <Text>{text}</Text>
      </TouchableOpacity>
    </View>
  );
}
