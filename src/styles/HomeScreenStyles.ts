import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  // Header Styles
  header: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  logo: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    color: "#000",
  },
  logoImage: {
    width: 120,
    height: 32,
  },
  cartContainer: {
    position: "relative",
  },
  cartIcon: {
    fontSize: 24,
    color: "#000",
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF4444",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  
  // Search Styles
  searchContainer: {
    backgroundColor: "#f5f5f5",
    margin: 20,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  searchIcon: {
    fontSize: 18,
    color: "#999",
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: "#333",
  },
  
  // Content Styles
  scrollContent: {
    paddingBottom: 100, // TabBar için alan bırak
  },
  
  // Hero Banner Styles
  heroBanner: {
    height: 200,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  
  // Categories Styles
  categoriesSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    color: "#333",
    marginHorizontal: 20,
    marginBottom: 15,
  },
  categoriesGrid: {
    paddingHorizontal: 15,
  },
  categoryRow: {
    flexDirection: "row",
    marginBottom: 15,
  },
  categoryCard: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    borderRadius: 15,
    padding: 15,
    marginHorizontal: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 80,
  },
  categoryLeft: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: "#333",
    marginBottom: 5,
  },
  categoryButton: {
    backgroundColor: "#000",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  categoryButtonText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  categoryImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  
  // Products Section
  productsSection: {
    marginBottom: 20,
  },
  productsRow: {
    flexDirection: "row",
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  productCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productImage: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },
  productBadge: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "#FF4444",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  productBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  productTitle: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: "#333",
    textAlign: "center",
  },
  
  // Fixed TabBar Styles
  tabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    paddingBottom: 25,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabItem: {
    alignItems: "center",
    minWidth: 60,
  },
  tabIcon: {
    fontSize: 24,
    color: "#999",
    marginBottom: 5,
  },
  tabIconActive: {
    color: "#007AFF",
  },
  tabLabel: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: "#999",
  },
  tabLabelActive: {
    color: "#007AFF",
    fontFamily: "Inter_600SemiBold",
  },
});