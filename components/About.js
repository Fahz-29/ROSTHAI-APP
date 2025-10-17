import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native"; // ใช้ useNavigation

const About = () => {
  const navigation = useNavigation(); // สร้างตัวแปร navigation

  const handleBackPress = () => {
    navigation.goBack(); // ใช้สำหรับกลับไปยังหน้าก่อนหน้า
  };

  return (
    <View style={styles.container}>
      {/* ปุ่ม Back */}
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Icon name="chevron-left" size={25} color="#b2422d" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/Rosthai.png")}
          style={styles.logo}
        />
      </View>

      {/* About Section */}
      <View style={styles.aboutContainer}>
        <Text style={styles.aboutText}>About Ros Thai</Text>
        <Text style={styles.aboutDescription}>
          "รสไทย" (Ros Thai) คือแอปที่ช่วยให้คุณรู้จักและสัมผัสกับอาหารไทยจากทุกภาคของประเทศ ผ่านการแนะนำเมนูอาหารยอดนิยม สูตรอาหาร วิธีทำ และร้านอาหารท้องถิ่นที่น่าสนใจ พร้อมข้อมูลเกี่ยวกับประวัติและวัฒนธรรมอาหารในแต่ละภาค นอกจากนี้ยังมีแผนที่ร้านอาหารเพื่อค้นหาสถานที่กินอร่อยๆ ใกล้ตัว แอป "รสไทย" เป็นเครื่องมือที่ทำให้การสำรวจรสชาติอาหารไทยเป็นเรื่องง่ายและสนุก!
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef0e1",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 50, // Adjusted for spacing
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginLeft: 10, // ปรับระยะห่างจากซ้าย
    position: "absolute", // ให้ปุ่มกลับอยู่ที่มุมบนซ้าย
    top: 70,
    left: 10,
  },
  backText: {
    fontSize: 18,
    marginLeft: 10,
    color: "#b2422d",
    fontWeight: "bold",
  },
  logoContainer: {
    marginBottom: 10,
  },
  logo: {
    width: 230,
    height: 230,
    resizeMode: "contain",
  },
  aboutContainer: {
    padding: 20,
    alignItems: "center",
  },
  aboutText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#b2422d",
    marginBottom: 10,
  },
  aboutDescription: {
    fontSize: 20,
    color: "#333",
    textAlign: "center",
    paddingHorizontal: 10,
  },
  appContainer: {
    backgroundColor: "#fef0e1",
    borderRadius: 30,
    height: 430,
    flex: 1,
  },
});

export default function App() {
  return (
    <View style={styles.appContainer}>
      <About />
    </View>
  );
}
