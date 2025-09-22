import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  logo: {
    width: 130,
    height: 60,
    alignSelf: "center",
    marginTop: 60,
  },
  title: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 20,
    fontFamily: "Inter_700Bold",
  },
  tabContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  activeTab: {
    backgroundColor: "#fff",
    borderBottomWidth: 2,
    borderBottomColor: "blue",
  },
  tabText: {
    fontSize: 16,
    color: "#555",
    fontFamily: "Inter_400Regular",
    paddingBottom: 4,
  },
  activeTabText: {
    color: "#2126AB",
    fontFamily: "Inter_600SemiBold",
  },
  form: {
    marginTop: 10,
  },
  label: {
    fontSize: 14,
    marginVertical: 5,
    fontFamily: "Inter_400Regular",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 16,
    marginBottom: 10,
    fontFamily: "Inter_400Regular",
  },
  forgot: {
    alignItems: "flex-end",
    marginBottom: 20,
  },
  forgotText: {
    color: "blue",
    textDecorationLine: "underline",
    fontFamily: "Inter_400Regular",
  },
  button: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 4,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
});