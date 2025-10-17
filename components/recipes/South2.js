import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native"; // เพิ่มการ import TouchableOpacity
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native"; // ใช้ useNavigation

const South2 = () => {
  const navigation = useNavigation(); // สร้างตัวแปร navigation

  const handleBackPress = () => {
    navigation.goBack(); // ใช้สำหรับกลับไปยังหน้าก่อนหน้า
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ปุ่ม Back */}
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Icon name="chevron-left" size={25} color="#b2422d" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>ใบเหลียงผัดไข่</Text>
      <Image source={require("../../assets/South2.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. ใบเหลียง 1 กำ</Text>
      <Text style={styles.text}>2. ไข่ไก่ 2 ฟอง</Text>
      <Text style={styles.text}>3. กระเทียมสับหยาบ 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>4. น้ำมันหอย 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>5. ซีอิ้วขาว 1 ช้อนชา</Text>
      <Text style={styles.text}>6. ซอสปรุงรส 1 ช้อนชา</Text>
      <Text style={styles.text}>7. น้ำตาลทรายหยิบมือ</Text>
      <Text style={styles.text}>8. น้ำมันสำหรับผัด 1 ช้อนโต๊ะ</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>
        1. เด็ดใบเหลียงทั้งยอดเอาแต่ส่วนที่เป็นใบอ่อน ไม่เอาใบแก่มาก
        จากนั้นนำไปล้างให้น้ำให้สะอาด ผึ่งให้สะเด็ดน้ำ
      </Text>
      <Text style={styles.text}><Text style={styles.highlightText}>เคล็ดลับ</Text> : หากใบไหนใหญ่ตัดได้ตามที่ต้องการ</Text>
      <Text style={styles.text}>
        2. ใส่น้ำมันในกระทะเปิดไฟกลาง
        พอน้ำมันเริ่มร้อนใส่กระเทียมที่เราสับไว้ลงผัดให้พอเหลือง
      </Text>
      <Text style={styles.text}>
        3. นำใบเหลียงใส่ลงไปผัดสักแป๊บ (ไม่นาน) พอให้ใบเหลียงเริ่มเหี่ยว
      </Text>
      <Text style={styles.text}>
        4. แหวกตรงกลางกระทะ ต่อยไข่ลงไป ใช้ปลายตะหลิวยี ๆ
        ให้ไข่แดงและไข่ขาวเข้ากันเล็กน้อย จากนั้นนำใบเหลียงที่อยู่ข้างๆ มากลบไข่
        จากนั้นปรุงรสด้วยน้ำมันหอย ซีอิ๊วขาว ซอสปรุงรส น้ำตาลทราย คนให้เข้ากัน
        ชิมตามชอบ พร้อมตักเสิร์ฟ
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 20,
    backgroundColor: "#fff",
    paddingBottom: 20, // เพิ่ม padding ด้านล่างให้พอดี
  },
  image: {
    width: "80%",
    height: 200,
    borderRadius: 8,
    marginBottom: 20, // ปรับให้เว้นระยะ
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#b2422d",
    marginBottom: 60,
    top: 50,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#b2422d",
    textAlign: "left", // ปรับการจัดตำแหน่ง
    marginRight: 280,
  },
  text: {
    fontSize: 17,
    color: "#333",
    marginBottom: 10,
    textAlign: "left",
    width: "90%",
    paddingHorizontal: 15,
  },
  highlightText: {
    color: "#e74c3c", // สีแดงหรือสีที่คุณต้องการ
    fontWeight: "bold", // ถ้าต้องการทำให้ข้อความเด่นขึ้น
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 0,
    marginRight: 270,
    marginTop: 60,
  },
  backText: {
    fontSize: 18,
    marginLeft: 10,
    color: "#b2422d",
    fontWeight: "bold",
  },
});

export default South2;
