import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Logout from "./Logout"; // az önce yazdığın component

export default function Account() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Ionicons name="heart" size={32} color={"darkgrey"} />
        <Text style={styles.rowText}> Favorilerim</Text>
        <Ionicons onPress={()=> navigation.navigate('Favoriler')}  name="arrow-forward" size={32} color={"darkgrey"} />
      </View>

      <View style={styles.row}>
        <Ionicons name="location" size={32} color={"darkgrey"} />
        <Text style={styles.rowText}> Adreslerim</Text>
        <Ionicons name="arrow-forward" size={32} color={"darkgrey"} />
      </View>

      <View style={styles.row}>
        <Ionicons name="person" size={32} color={"darkgrey"} />
        <Text style={styles.rowText}> Kullanıcı Bilgileri </Text>
        <Ionicons name="arrow-forward" size={32} color={"darkgrey"} />
      </View>

      <View style={styles.row}>
        <Ionicons name="lock-closed-outline" size={32} color={"darkgrey"} />
        <Text style={styles.rowText}> Şifre Değiştir</Text>
        <Ionicons name="arrow-forward" size={32} color={"darkgrey"} />
      </View>

     
      <View style={styles.row}>
        <Ionicons name="log-out" size={32} color={"darkgrey"} />
        <Logout navigation={navigation} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    paddingVertical: 25,
    borderBottomWidth: 0.25,
  },
  rowText: {
    fontSize: 27,
    marginLeft: 16,
  },
  container: {
    marginTop: 100,
    justifyContent: 'center',
  },
});
