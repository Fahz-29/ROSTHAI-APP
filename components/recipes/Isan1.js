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

const Isan1 = () => {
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

      <Text style={styles.title}>ส้มตำ</Text>
      <Image source={require("../../assets/Isan1.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. มะละกอ สับ</Text>
      <Text style={styles.text}>2. กระเทียม กลีบเล็ก 4 กลีบ</Text>
      <Text style={styles.text}>3. พริกชี้ฟ้าแดง ตามชอบความเผ็ด 7 เม็ด</Text>
      <Text style={styles.text}>
        4. มะเขือเทศ ถ้าลูกเล็กๆก็ ประมาณ 4 ลูก 1 ลูก
      </Text>
      <Text style={styles.text}>5. น้ำปลาร้า มีขายทั่วไป 2 ช้อน</Text>
      <Text style={styles.text}>6. น้ำปลา 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>7. มะนาว 1 ลูก</Text>
      <Text style={styles.text}>8. น้ำตาลปิ๊บ 1/2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>9. ผงชูรส หนึ่งช้อนชา</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>
        1. สับมะละกอ เตรียมไว้ เสร็จใส่กระเทียม พริก ตำพอหยาบ
      </Text>
      <Text style={styles.text}>
        2. ใส่มะเขือเทศ ลงไป ปรุงรสด้วย น้ำปลาร้า น้ำปลา มะนาว น้ำตาลปิ๊บ ผงชูรส
        ชิม
      </Text>
      <Text style={styles.text}>
        3. ใส่เส้นมะละกอลงไปหนึ่งหยิบมือ ตำคบุกเคล้าให้เข้ากัน
        ชิมปรุงรสเพิ่มเติมตามความชอบ
      </Text>
      <Text style={styles.text}>4. จัดใส่จานเสิร์ฟเลย</Text>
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

export default Isan1;
