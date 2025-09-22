import { useNavigation } from '@react-navigation/native';
import React, { useState } from "react";
import {
    Alert,
    Image,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { styles } from "../styles/LoginScreenStyles";
import { useCustomFonts } from '../utils/FontLoader'; // Path'i doğru klasör yapısına göre ayarlayın


interface NavigationProps {
  navigate: (screen: string) => void;
}

export default function LoginScreen() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const navigation = useNavigation<NavigationProps>();
  const fontsLoaded = useCustomFonts();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Hata", "Lütfen tüm alanları doldurun");
      return;
    }

    // Burada login API call'unu yapabilirsiniz
    console.log("Login attempt:", { email, password });

    // Başarılı giriş sonrası HomeScreen'e yönlendir
    navigation.navigate("HomeScreen");
  };

  const handleRegister = () => {
    if (!fullName || !email || !password) {
      Alert.alert("Hata", "Lütfen tüm alanları doldurun");
      return;
    }

    // Burada register API call'unu yapabilirsiniz
    console.log("Register attempt:", { fullName, email, password });

    // Başarılı kayıt sonrası HomeScreen'e yönlendir
    navigation.navigate("HomeScreen");
  };

  if (!fontsLoaded) {
    return null; // Veya loading spinner gösterebilirsiniz
  }

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={require("../assets/images/splash-screen.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.title}>
        {activeTab === "login" ? "Giriş Yap" : "Üye Ol"}
      </Text>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "login" && styles.activeTab]}
          onPress={() => setActiveTab("login")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "login" && styles.activeTabText,
            ]}
          >
            Giriş Yap
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "register" && styles.activeTab]}
          onPress={() => setActiveTab("register")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "register" && styles.activeTabText,
            ]}
          >
            Üye Ol
          </Text>
        </TouchableOpacity>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {activeTab === "register" && (
          <>
            <Text style={styles.label}>Ad</Text>
            <TextInput
              style={styles.input}
              placeholder=""
              value={fullName}
              onChangeText={setFullName}

            />
            <Text style={styles.label}>Soyad</Text>
            <TextInput
              style={styles.input}
              placeholder=""
            />
          </>
        )}

        <Text style={styles.label}>E-Posta</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Şifre</Text>
        <TextInput
          style={styles.input}
          placeholder=""
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {activeTab === "login" && (
          <TouchableOpacity style={styles.forgot}>
            <Text style={styles.forgotText}>Şifremi Unuttum?</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={activeTab === "login" ? handleLogin : handleRegister}
        >
          <Text style={styles.buttonText}>
            {activeTab === "login" ? "GİRİŞ YAP" : "ÜYE OL"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}