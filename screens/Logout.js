import React from "react";
import { TouchableOpacity, Text, Alert, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import { logout } from "../api"; 

export default function Logout({ navigation }) {
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const response = await dispatch(logout()).unwrap();
      if (response?.status === "success") {
        Alert.alert("Çıkış Yapıldı", response.message || "Başarıyla çıkış yapıldı");
        navigation.replace("Login"); 
      }
    } catch (err) {
      Alert.alert("Hata", err?.message || "Çıkış yapılamadı");
    }
  };

  return (
    <TouchableOpacity style={styles.btn} onPress={handleLogout}>
      <Text style={styles.btnText}>Çıkış Yap</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#e91e63",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
