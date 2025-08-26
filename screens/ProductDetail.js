// screens/ProductDetail.js
import React, { useEffect } from "react";
import {
  StyleSheet,
  Text,
  ActivityIndicator,
  View,
  ScrollView,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useRoute } from "@react-navigation/native";
import { getProductDetail } from "../api";
import DetailCard from "../components/DetailCard";

export default function ProductDetail() {
  const route = useRoute();
  const { product_id } = route.params || {};
  const dispatch = useDispatch();

  const {
    data = {},
    isLoading,
    images = [],
  } = useSelector((s) => s.productDetail || {});


  const mainImage =
    (Array.isArray(images) && images.length > 0 && images[0]) ||
    data?.img_url ||
    null;

  useEffect(() => {
    if (product_id) {
      dispatch(getProductDetail({ product_id }));
    }
  }, [dispatch, product_id]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#d24f4f" />
      </View>
    );
  }


  if (!data || (!data.id && !data.product_id)) {
    return <Text style={styles.warn}>Ürün bulunamadı</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      <DetailCard
        product_id={data?.product_id || data?.id || product_id}
        name={data?.title}
        image={mainImage}
        price={data?.price}
        description={data?.description}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: "#fff" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  warn: { color: "tomato", fontSize: 16, textAlign: "center", marginTop: 20 },
});
