import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../api"; // createAsyncThunk login

export default function Login({ navigation }) {
  const dispatch = useDispatch();
  const { isLoading, user, error } = useSelector((s) => s.authentication);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Uyarı", "E-posta ve şifreyi giriniz.");
      return;
    }

    try {
      const res = await dispatch(login({ email, password })).unwrap();

      if (res?.status === "success") {
        Alert.alert("Başarılı", res.message);
        // Örn: giriş sonrası ana sayfaya yönlendirme
        // navigation.navigate("Home");
      } else {
        Alert.alert("Hata", res?.message || "Giriş başarısız");
      }
    } catch (err) {
      Alert.alert("Hata", err?.message || "Giriş başarısız");
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e91e63" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>

      <TextInput
        style={styles.input}
        placeholder="E-posta"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Şifre"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      {error && <Text style={styles.error}>Hata: {error}</Text>}

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>Giriş</Text>
      </TouchableOpacity>

      {user && (
        <Text style={styles.info}>
          Hoşgeldin {user.name} ({user.email})
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16, backgroundColor: "#fff" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 34, fontWeight: "bold", textAlign: "center", marginBottom: 24 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
  },
  btn: {
    backgroundColor: "#e91e63",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  error: { color: "tomato", marginBottom: 10, textAlign: "center" },
  info: { marginTop: 20, textAlign: "center", color: "green" },
});
