 import { StyleSheet, Platform, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

// Screen size conditions
const isSmallScreen = width < 360;
const isTablet = width >= 768 && width < 1024;
const isLargeScreen = width >= 1024;

// Dynamic font helper
const dynamicFont = (small, normal, tablet, large) => {
  if (isLargeScreen) return large;
  if (isTablet) return tablet;
  if (isSmallScreen) return small;
  return normal;
};

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#71C9CE",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: isSmallScreen ? 10 : isTablet ? 40 : 20,
    paddingVertical: isSmallScreen ? 12 : 20,
     

  },

  card: {
    width: "100%",
    maxWidth: isLargeScreen ? 600 : isTablet ? 500 : 420,
    backgroundColor: "#CBF1F5",
    borderRadius: 20,
    padding: isSmallScreen ? 14 : isTablet ? 28 : 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },

  title: {
    fontSize: dynamicFont(20, 24, 28, 32),
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 14,
    color: "#111827",
    letterSpacing: 0.5,
  },

  input: {
    height: Platform.OS === "ios" ? 44 : 48,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    fontSize: dynamicFont(13, 15, 16, 18),
    marginBottom: dynamicFont(10, 14, 16, 20),
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
image: {
  width: 90,
  height: 90,
  alignSelf: "center",
  marginBottom: 20,
   backgroundColor:"#CBF1F5",
  borderRadius: 45,   // circle banane ke liye (optional)
  shadowColor: "#000",
  shadowOpacity: 0.2,
  shadowRadius: 6,
  elevation: 5,       // Android shadow
},
  button: {
    height: dynamicFont(44, 48, 52, 56),
    borderRadius: 12,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 18,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: dynamicFont(14, 16, 18, 20),
    letterSpacing: 0.8,
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 18,
  },

  small: {
    fontSize: 14,
    color: "#374151",
  },

  links: {
    fontWeight: "600",
    color: "#2563eb",
    textDecorationLine: "underline",
    marginLeft: 4,
  },

  forgottitle: {
    color: "#ef4444",
    fontWeight: "500",
    marginTop: 6,
    marginBottom: 8,
    marginRight: 10,
    fontSize: 15,
    textAlign: "right",
    textDecorationLine: "underline",
  },
});
