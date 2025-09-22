import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCustomFonts } from "../utils/FontLoader";

interface SearchScreenProps {
  navigation: any;
}

export default function SearchScreen({ navigation }: SearchScreenProps) {
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState("search");
  const fontsLoaded = useCustomFonts();

  if (!fontsLoaded) {
    return null;
  }

  const handleHomePress = () => {
    setActiveTab("home");
    navigation.navigate('HomeScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>
          OJS{'\n'}
          <Text style={styles.logoSubtitle}>NUTRITION</Text>
        </Text>
        <TouchableOpacity>
          <Text style={styles.skipButton}>Vazgeç</Text>
        </TouchableOpacity>
      </View>

      {/* Search Section */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Ürün ara"
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
            autoFocus={true}
          />
        </View>
      </View>

      {/* Empty Content Area */}
      <View style={styles.contentArea}>
        {/* Bu alan ürün arama sonuçları için boş bırakılmış */}
        <Text style={styles.emptyText}>
          {searchText ? `"${searchText}" için sonuçlar...` : "Aradığınız ürünü yazın"}
        </Text>
      </View>

      {/* Fixed TabBar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={handleHomePress}
        >
          <Text
            style={[
              styles.tabIcon,
              activeTab === "home" && styles.tabIconActive,
            ]}
          >
            🏠
          </Text>
          <Text
            style={[
              styles.tabLabel,
              activeTab === "home" && styles.tabLabelActive,
            ]}
          >
            Anasayfa
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab("search")}
        >
          <Text
            style={[
              styles.tabIcon,
              activeTab === "search" && styles.tabIconActive,
            ]}
          >
            🔍
          </Text>
          <Text
            style={[
              styles.tabLabel,
              activeTab === "search" && styles.tabLabelActive,
            ]}
          >
            Ürün Ara
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => {
            setActiveTab("products");
            navigation.navigate('AllProductsScreen');
          }}
        >
          <Text
            style={[
              styles.tabIcon,
              activeTab === "products" && styles.tabIconActive,
            ]}
          >
            🏆
          </Text>
          <Text
            style={[
              styles.tabLabel,
              activeTab === "products" && styles.tabLabelActive,
            ]}
          >
            Tüm Ürünler
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab("menu")}
        >
          <Text
            style={[
              styles.tabIcon,
              activeTab === "menu" && styles.tabIconActive,
            ]}
          >
            ☰
          </Text>
          <Text
            style={[
              styles.tabLabel,
              activeTab === "menu" && styles.tabLabelActive,
            ]}
          >
            Menü
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#fff",
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    fontFamily: "Inter_700Bold",
  },
  logoSubtitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  skipButton: {
    fontSize: 16,
    color: "#007AFF",
    fontFamily: "Inter_400Regular",
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
    color: "#666",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
    fontFamily: "Inter_400Regular",
  },
  contentArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    fontFamily: "Inter_400Regular",
  },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingBottom: 25,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  tabIcon: {
    fontSize: 24,
    color: "#999",
    marginBottom: 4,
  },
  tabIconActive: {
    color: "#007AFF",
  },
  tabLabel: {
    fontSize: 12,
    color: "#999",
    fontFamily: "Inter_400Regular",
  },
  tabLabelActive: {
    color: "#007AFF",
    fontWeight: "600",
  },
});