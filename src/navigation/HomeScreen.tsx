import React, { useState } from "react";
import {
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CartIcon from "../assets/svg/cart.svg";
import { styles } from "../styles/HomeScreenStyles";
import { useCustomFonts } from "../utils/FontLoader";

const categories = [
  {
    id: 1,
    title: "PROTEİN",
    image: require("../assets/images/protein.png"),
    backgroundColor: "#E8F4FD",
  },
  {
    id: 2,
    title: "VİTAMİNLER",
    image: require("../assets/images/vitamins.png"),
    backgroundColor: "#FFF0E6",
  },
  {
    id: 3,
    title: "SPOR GIDALARI",
    image: require("../assets/images/sports.png"),
    backgroundColor: "#F0F0F0",
  },
  {
    id: 4,
    title: "GIDA",
    image: require("../assets/images/food.png"),
    backgroundColor: "#E6F7FF",
  },
  {
    id: 5,
    title: "SAĞLIK",
    image: require("../assets/images/health.png"),
    backgroundColor: "#F6F6F6",
  },
  {
    id: 6,
    title: "TÜM ÜRÜNLER",
    image: require("../assets/images/all-products.png"),
    backgroundColor: "#E6F7FF",
  },
];

const products = [
  {
    id: 1,
    title: "Vitamin C",
    image: require("../assets/images/vitamin-c.png"),
    badge: "İNDİRİM",
  },
  {
    id: 2,
    title: "Broccoli",
    image: require("../assets/images/broccoli.png"),
    badge: "YENİ",
  },
];

export default function HomeScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState("home");
  const [searchText, setSearchText] = useState("");
  const fontsLoaded = useCustomFonts();

  if (!fontsLoaded) {
    return null;
  }

  // Handle cart button press
  const handleCartPress = () => {
    navigation.navigate('LoginScreen');
  };

  // Handle search tab press
  const handleSearchTabPress = () => {
    setActiveTab("search");
    navigation.navigate('SearchScreen');
  };

  const renderCategories = () => {
    const rows = [];
    for (let i = 0; i < categories.length; i += 2) {
      const leftCategory = categories[i];
      const rightCategory = categories[i + 1];

      rows.push(
        <View key={`category-row-${i}`} style={styles.categoryRow}>
          <TouchableOpacity
            style={[
              styles.categoryCard,
              { backgroundColor: leftCategory.backgroundColor },
            ]}
          >
            <View style={styles.categoryLeft}>
              <Text style={styles.categoryTitle}>{leftCategory.title}</Text>
              <TouchableOpacity style={styles.categoryButton}>
                <Text style={styles.categoryButtonText}>İNCELE</Text>
              </TouchableOpacity>
            </View>
            <Image
              source={leftCategory.image}
              style={styles.categoryImage}
              resizeMode="cover"
            />
          </TouchableOpacity>

          {rightCategory && (
            <TouchableOpacity
              style={[
                styles.categoryCard,
                { backgroundColor: rightCategory.backgroundColor },
              ]}
            >
              <View style={styles.categoryLeft}>
                <Text style={styles.categoryTitle}>{rightCategory.title}</Text>
                <TouchableOpacity style={styles.categoryButton}>
                  <Text style={styles.categoryButtonText}>İNCELE</Text>
                </TouchableOpacity>
              </View>
              <Image
                source={rightCategory.image}
                style={styles.categoryImage}
                resizeMode="cover"
              />
            </TouchableOpacity>
          )}
        </View>
      );
    }
    return rows;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/splash-screen.png")}
          style={styles.logoImage}
          resizeMode="contain"
        />
        <TouchableOpacity style={styles.cartContainer} onPress={handleCartPress}>
          <CartIcon width={32} height={32} fill="black" />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>0</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Aradığınız ürünü yazınız..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
         {/* Hero Banner */}
        <TouchableOpacity style={styles.heroBanner}>
          <Image
            source={require("../assets/images/hero-banner.png")}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </TouchableOpacity>

        {/* Categories Section */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Kategoriler</Text>
          <View style={styles.categoriesGrid}>{renderCategories()}</View>
        </View>

        {/* Products Section */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>Öne Çıkan Ürünler</Text>
          <View style={styles.productsRow}>
            {products.map((product) => (
              <TouchableOpacity key={`product-${product.id}`} style={styles.productCard}>
                <View>
                  <Image
                    source={product.image}
                    style={styles.productImage}
                    resizeMode="cover"
                  />
                  <View style={styles.productBadge}>
                    <Text style={styles.productBadgeText}>{product.badge}</Text>
                  </View>
                </View>
                <Text style={styles.productTitle}>{product.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Extra content to demonstrate scrolling */}
        <View style={{ height: 300, backgroundColor: "#f9f9f9", margin: 20, borderRadius: 15 }}>
          <Text style={[styles.sectionTitle, { textAlign: "center", marginTop: 50 }]}>
            Daha Fazla İçerik
          </Text>
          <Text style={{ textAlign: "center", fontFamily: "Inter_400Regular", color: "#666", marginTop: 20 }}>
          </Text>
        </View>
      </ScrollView>

      {/* Fixed TabBar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setActiveTab("home")}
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
          onPress={handleSearchTabPress}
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