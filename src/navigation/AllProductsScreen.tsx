import React, { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCustomFonts } from "../utils/FontLoader";

interface Category {
  id: number;
  title: string;
  image: any;
}

interface Product {
  id: number;
  title: string;
  price: string;
  originalPrice: string | null;
  discount: string | null;
  image: any;
}

interface AllProductsScreenProps {
  navigation: any;
}

const categories: Category[] = [
  {
    id: 1,
    title: "PROTEİN",
    image: require("../assets/images/protein.png"),
  },
  {
    id: 2,
    title: "VİTAMİNLER",
    image: require("../assets/images/vitamins.png"),
  },
  {
    id: 3,
    title: "SPOR GIDALARI",
    image: require("../assets/images/sports.png"),
  },
  {
    id: 4,
    title: "GIDA",
    image: require("../assets/images/food.png"),
  },
  {
    id: 5,
    title: "SAĞLIK",
    image: require("../assets/images/health.png"),
  },
  {
    id: 6,
    title: "AKSESUAR",
    image: require("../assets/images/all-products.png"),
  },
];

const bestSellerProducts: Product[] = [
  {
    id: 1,
    title: "Whey Protein",
    price: "299,99 TL",
    originalPrice: "399,99 TL",
    discount: "%25",
    image: require("../assets/images/vitamin-c.png"),
  },
  {
    id: 2,
    title: "Creatine Monohydrate",
    price: "149,99 TL",
    originalPrice: null,
    discount: null,
    image: require("../assets/images/broccoli.png"),
  },
  {
    id: 3,
    title: "BCAA 2:1:1",
    price: "199,99 TL",
    originalPrice: "249,99 TL",
    discount: "%20",
    image: require("../assets/images/vitamin-c.png"),
  },
  {
    id: 4,
    title: "Pre-Workout",
    price: "179,99 TL",
    originalPrice: null,
    discount: null,
    image: require("../assets/images/broccoli.png"),
  },
];

export default function AllProductsScreen({ navigation }: AllProductsScreenProps) {
  const [activeTab, setActiveTab] = useState("products");
  const fontsLoaded = useCustomFonts();

  if (!fontsLoaded) {
    return null;
  }

  const handleHomePress = () => {
    setActiveTab("home");
    navigation.navigate('HomeScreen');
  };

  const handleSearchPress = () => {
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
          <TouchableOpacity style={styles.categoryCard}>
            <Image
              source={leftCategory.image}
              style={styles.categoryImage}
              resizeMode="cover"
            />
            <Text style={styles.categoryTitle}>{leftCategory.title}</Text>
          </TouchableOpacity>

          {rightCategory && (
            <TouchableOpacity style={styles.categoryCard}>
              <Image
                source={rightCategory.image}
                style={styles.categoryImage}
                resizeMode="cover"
              />
              <Text style={styles.categoryTitle}>{rightCategory.title}</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }
    return rows;
  };

  const renderBestSellers = () => {
    const rows = [];
    for (let i = 0; i < bestSellerProducts.length; i += 2) {
      const leftProduct = bestSellerProducts[i];
      const rightProduct = bestSellerProducts[i + 1];

      rows.push(
        <View key={`product-row-${i}`} style={styles.productRow}>
          <TouchableOpacity style={styles.productCard}>
            <View style={styles.productImageContainer}>
              <Image
                source={leftProduct.image}
                style={styles.productImage}
                resizeMode="cover"
              />
              {leftProduct.discount && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{leftProduct.discount}</Text>
                </View>
              )}
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>{leftProduct.title}</Text>
              <View style={styles.priceContainer}>
                <Text style={styles.currentPrice}>{leftProduct.price}</Text>
                {leftProduct.originalPrice && (
                  <Text style={styles.originalPrice}>{leftProduct.originalPrice}</Text>
                )}
              </View>
            </View>
          </TouchableOpacity>

          {rightProduct && (
            <TouchableOpacity style={styles.productCard}>
              <View style={styles.productImageContainer}>
                <Image
                  source={rightProduct.image}
                  style={styles.productImage}
                  resizeMode="cover"
                />
                {rightProduct.discount && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{rightProduct.discount}</Text>
                  </View>
                )}
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productTitle}>{rightProduct.title}</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.currentPrice}>{rightProduct.price}</Text>
                  {rightProduct.originalPrice && (
                    <Text style={styles.originalPrice}>{rightProduct.originalPrice}</Text>
                  )}
                </View>
              </View>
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
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tüm Ürünler</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kategoriler</Text>
          <View style={styles.categoriesContainer}>
            {renderCategories()}
          </View>
        </View>

        {/* Best Sellers Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Çok Satanlar</Text>
          <View style={styles.productsContainer}>
            {renderBestSellers()}
          </View>
        </View>
      </ScrollView>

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
          onPress={handleSearchPress}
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
          onPress={() => setActiveTab("products")}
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
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  backButton: {
    fontSize: 24,
    color: "#007AFF",
    fontWeight: "bold",
  },
  headerSpacer: {
    width: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    fontFamily: "Inter_700Bold",
    marginBottom: 15,
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  categoryCard: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 5,
  },
  categoryImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
  },
  productsContainer: {
    marginBottom: 20,
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  productCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImageContainer: {
    position: "relative",
    alignItems: "center",
    marginBottom: 10,
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
  },
  discountBadge: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "#ff4444",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  discountText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    fontFamily: "Inter_700Bold",
  },
  productInfo: {
    alignItems: "center",
  },
  productTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
    marginBottom: 8,
  },
  priceContainer: {
    alignItems: "center",
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#007AFF",
    fontFamily: "Inter_700Bold",
  },
  originalPrice: {
    fontSize: 14,
    color: "#999",
    textDecorationLine: "line-through",
    fontFamily: "Inter_400Regular",
    marginTop: 2,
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