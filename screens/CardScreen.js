import React, { useEffect } from "react";
import { 
  View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Alert 
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import { getBasket, removeFromCart, updateCart } from "../api";

const RENK = "#e91e63";

export default function SepetEkrani() {
  const sepet = useSelector((state) => state.getBasket?.data) || [];
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getBasket());
  }, [dispatch]);

 
  const toplam = sepet.reduce(
    (tutar, urun) => tutar + Number(urun.price) * Number(urun.qty),
    0
  );

  
  const adetArtir = (urun) => {
    dispatch(updateCart({ rowID: urun.rowid, qty: urun.qty + 1 }))
      .then(() => dispatch(getBasket()))
      .catch(() => Alert.alert("Hata", "Adet artırılamadı"));
  };

  const adetAzalt = (urun) => {
    if (urun.qty <= 1) return;
    dispatch(updateCart({ rowID: urun.rowid, qty: urun.qty - 1 }))
      .then(() => dispatch(getBasket()))
      .catch(() => Alert.alert("Hata", "Adet azaltılamadı"));
  };


  const urunSil = (urun) => {
    dispatch(removeFromCart({ rowID: urun.rowid }))
      .then(() => dispatch(getBasket()))
      .catch(() => Alert.alert("Hata", "Ürün silinemedi"));
  };

  const urunGorunumu = ({ item }) => (
    <View style={styles.kart}>
      <Image source={{ uri: item.img_url }} style={styles.resim} />

      <View style={{ flex: 1 }}>
        <Text style={styles.baslik}>{item.title}</Text>
        <Text style={styles.fiyat}>{item.price} TL</Text>
      </View>

     
      <TouchableOpacity onPress={() => urunSil(item)}>
        <Ionicons name="trash" size={22} color={RENK} />
      </TouchableOpacity>

   
      <View style={styles.adetKutusu}>
        <TouchableOpacity onPress={() => adetAzalt(item)}>
          <Ionicons name="remove" size={18} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.adetYazi}>{item.qty}</Text>
        <TouchableOpacity onPress={() => adetArtir(item)}>
          <Ionicons name="add" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.sayfa}>
      <Text style={styles.baslikUst}>Sepetim</Text>

      <FlatList
        data={sepet}
        keyExtractor={(urun) => urun.rowid}
        renderItem={urunGorunumu}
        ListEmptyComponent={<Text style={styles.bos}>Sepetiniz boş</Text>}
      />

      <View style={styles.altBar}>
        <Text style={styles.toplam}>Toplam: {toplam.toFixed(2)} TL</Text>
        <TouchableOpacity
          style={styles.satinAlBtn}
          onPress={() => Alert.alert("Bilgi", "Ödeme sayfasına gidiliyor.")}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            Alışverişi Tamamla
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sayfa: { flex: 1, backgroundColor: "#fff" },
  baslikUst: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: RENK,
    marginVertical: 10,
  },
  kart: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    padding: 10,
    margin: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  resim: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
  baslik: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
  fiyat: { color: RENK, fontWeight: "bold" },
  adetKutusu: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
    backgroundColor: RENK,
    borderRadius: 6,
    paddingHorizontal: 6,
  },
  adetYazi: { color: "#fff", marginHorizontal: 6, fontWeight: "bold" },
  altBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  toplam: { fontSize: 16, fontWeight: "bold", color: RENK },
  satinAlBtn: {
    backgroundColor: RENK,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  bos: { textAlign: "center", marginTop: 20, color: "#999" },
});
