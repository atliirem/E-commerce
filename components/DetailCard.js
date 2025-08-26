// components/DetailCard.js
import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addBasket, getBasket } from "../api"; 
import { toggleFavoritte, getFavoritte } from "../api/favoriteThunks";
import { Ionicons } from "@expo/vector-icons";

export default function DetailCard({ product_id, name, image, price, description }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favoritte.data);
  const [fav, setFav] = useState(false);


  useEffect(() => {
    dispatch(getFavoritte());
  }, [dispatch]);

  useEffect(() => {
    const isFav = favorites?.some((item) => item.product_id === product_id);
    setFav(isFav);
  }, [favorites, product_id]);


  const handleAddToCart = () => {
    dispatch(addBasket({ product_id, qty: "1" }))
      .unwrap()
      .then(() => {
        dispatch(getBasket()); 
        Alert.alert("Sepet İşlemi", `${name} sepete eklendi.`);
      })
      .catch(() => Alert.alert("Hata", "Sepete ekleme başarısız!"));
  };

  // Favoriye ekle/çıkar
  const handleAddToFav = () => {
    dispatch(toggleFavoritte({ product_id }))
      .unwrap()
      .then(() => {
        dispatch(getFavoritte()); 
        Alert.alert("Favori İşlemi", fav ? `${name} favorilerden çıkarıldı.` : `${name} favorilere eklendi.`);
      })
      .catch(() => Alert.alert("Hata", "Favori ekleme/çıkarma başarısız!"));
  };

  return (
    <View style={styles.card}>
      {image ? (
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]}>
          <Text style={{ color: "#999" }}>Görsel yok</Text>
        </View>
      )}

      <Text style={styles.title}>{name}</Text>
      <Text style={styles.desc}>{description}</Text>

      <View style={styles.row}>
        <Text style={styles.price}>{price} TL</Text>

        <TouchableOpacity onPress={handleAddToFav} style={styles.heartBtn}>
          <Ionicons name={fav ? "heart" : "heart-outline"} size={22} color={fav ? "crimson" : "#444"} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleAddToCart}>
          <Ionicons name="cart" size={18} color="#fff" />
          <Text style={styles.btnText}> Sepete Ekle</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10 },
  image: { width: "100%", height: 320, backgroundColor: "#fafafa", borderRadius: 8 },
  imagePlaceholder: { alignItems: "center", justifyContent: "center" },
  title: { fontSize: 18, fontWeight: "700", color: "#111" },
  desc: { fontSize: 14, color: "#666", lineHeight: 20 },
  row: { marginTop: 6, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  price: { fontSize: 18, fontWeight: "700", color: "#111" },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "tomato",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  heartBtn: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
});
