import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";

const Setting = () => {
  const navigation = useNavigation();

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleNavigate = (screen) => {
    if (screen) {
      navigation.navigate(screen);
    } else {
      console.log("Screen not found");
    }
  };

  const handleLogout = () => {
    // Clear any user data or authentication status here if necessary
    navigation.navigate("Login"); // เปลี่ยนไปที่หน้า Login
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Icon name="chevron-left" size={25} color="#b2422d" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image source={require("../assets/Rosthai.png")} style={styles.logo} />
      </View>

      {/* Menu */}
      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => handleNavigate("EditProfile")}
        >
          <Text style={styles.menuText}>My Profile</Text>
          <Icon name="angle-right" size={25} color="#b2422d" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => handleNavigate("About")}
        >
          <Text style={styles.menuText}>About Ros Thai</Text>
          <Icon name="angle-right" size={25} color="#b2422d" />
        </TouchableOpacity>

        {/* Logout Button as a single button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef0e1",
    paddingTop: Platform.OS === "ios" ? 60 : 110, // เพิ่ม padding ให้เหมาะสมกับ iOS และ Android
    alignItems: "center",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: Platform.OS === "ios" ? 40 : 80, // ปรับตำแหน่งให้เหมาะสมกับแพลตฟอร์ม
    left: 20,
    zIndex: 1,
  },
  backText: {
    fontSize: 18,
    marginLeft: 10,
    color: "#b2422d",
    fontWeight: "bold",
  },
  logoContainer: {
    marginTop: Platform.OS === "ios" ? 50 : 30, // ปรับให้เหมาะสมกับแต่ละแพลตฟอร์ม
    marginBottom: 20,
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  menuContainer: {
    width: "80%",
    marginTop: 30,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuText: {
    fontSize: 18,
    color: "#b2422d",
    fontWeight: "bold",
  },
  logoutButton: {
    backgroundColor: "#b2422d",
    padding: 15,
    borderRadius: 10,
    marginTop: 40, // ลดระยะห่างจากเมนู
    width: "100%",
    alignItems: "center",
  },
  logoutText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
});

export default Setting;
