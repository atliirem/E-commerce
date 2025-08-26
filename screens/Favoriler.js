import React, { useEffect } from "react";
import { 
  View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Alert 
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import { toggleFavoritte, getFavoritte, IMG_BASE_URL } from "../api/favoriteThunks";

const RENK = "#e91e63";

export default function FavorilerimEkrani() {
  const image_path = "https://www.demo.pigasoft.com/eticaret/panel/uploads/product_v/original/";
  const favoriler = useSelector((state) => state.favoritte.data) || [];
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getFavoritte()); 
  }, [dispatch]);

  const favoriKaldir = (urun) => {
    dispatch(toggleFavoritte({ product_id: urun.product_id }))
      .unwrap()
      .then(() => {
        dispatch(getFavoritte()); 
        Alert.alert("Favoriler", `${urun.title} favorilerden çıkarıldı.`);
      })
      .catch(() => Alert.alert("Hata", "Favoriden çıkarılamadı!"));
  };

  const urunGorunumu = ({ item }) => (
    <View style={styles.kart}>
      <Image
        source={{ uri: image_path + item.img_url }}
        style={styles.resim}
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.baslik}>{item.title}</Text>
        <Text style={styles.fiyat}>{item.price} TL</Text>
      </View>

      <TouchableOpacity onPress={() => favoriKaldir(item)}>
        <Ionicons name="trash" size={22} color={RENK} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.sayfa}>
      <Text style={styles.baslikUst}>Favorilerim</Text>

      <FlatList
        data={favoriler}
        keyExtractor={(urun, index) => urun.product_id?.toString() || index.toString()}
        renderItem={urunGorunumu}
        ListEmptyComponent={<Text style={styles.bos}>Favori listeniz boş</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sayfa: { flex: 1, backgroundColor: "#fff" },
  baslikUst: {
    textAlign: "center",
    justifyContent: 'center',
    fontSize: 28,
    fontWeight: "bold",
    color: RENK,
    marginVertical: 50,
  },
  kart: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 10,
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  resim: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
  baslik: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
  fiyat: { color: RENK, fontWeight: "bold" },
  bos: { textAlign: "center", marginTop: 20, color: "#999" },
});
