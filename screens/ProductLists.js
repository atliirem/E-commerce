import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import axios from "axios";

export default function ProductList({ navigation }) {
  const route = useRoute();
  const category_id = route.params?.category_id; 

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log(" route.params:", route.params);
    console.log(" category_id:", category_id);

    if (!category_id) {
      console.warn("⚠️ category_id parametresi gelmedi!");
      return;
    }

    fetchProducts();
  }, [category_id]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "https://demo.pigasoft.com/eticaret/apiv1/productList",
        {
          per_page: 10,
          page: 0,
          category: 1, // Postman'da da zorunlu görünüyordu
          category_id: category_id, // ✅ parametre ile geliyor
        }
      );

      console.log("➡️ API Response:", response.data);

      if (response.data?.status === "success") {
        setProducts(response.data.data);
      } else {
        console.warn("⚠️ API başarısız:", response.data);
      }
    } catch (error) {
      console.error("❌ API Hatası:", error);
    } finally {
      setLoading(false);
    }
  };

const BASE_URL = "https://www.demo.pigasoft.com/eticaret/panel/uploads/product_v/original/";

const renderProduct = ({ item }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => navigation.navigate("ProductDetail", { product_id: item.id })}
  >
    <Image
      source={{ uri: `${BASE_URL}${item.img_url}` }}
      style={styles.image}
      resizeMode="contain"
      onError={() => console.log("Görsel yüklenemedi:", `${BASE_URL}${item.img_url}`)}
    />
    <Text style={styles.title}>{item.title}</Text>
  </TouchableOpacity>
);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="tomato" />
      </View>
    );
  }

  

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            Ürün bulunamadı.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    flex: 1,
    margin: 8,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
  },
  image: {
    width: 120,
    height: 120,
    resizeMode: "contain",
  },
  title: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
});
