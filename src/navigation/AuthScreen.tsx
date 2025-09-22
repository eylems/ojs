import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";


export default function AuthScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Üye Ol / Giriş Yap</Text>

      <Button
        title="Giriş Yap"
        onPress={() => navigation.navigate("Login")}
      />

      <Button
        title="Kayıt Ol"
        onPress={() => navigation.navigate("Register")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, marginBottom: 20 },
});
