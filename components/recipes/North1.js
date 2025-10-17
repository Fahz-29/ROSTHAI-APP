import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native"; // เพิ่มการ import TouchableOpacity
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native"; // ใช้ useNavigation

const North1 = () => {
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

      <Text style={styles.title}>ขนมจีนน้ำเงี้ยว</Text>
      <Image source={require("../../assets/North1.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. ขนมจีน 300 กรัม         2. หมูบด 300 กรัม </Text>
      <Text style={styles.text}>3. ซี่โครงหมู 300 กรัม       4. เลือดหมูต้ม 1 ก้อน</Text>
      <Text style={styles.text}>5. มะเขือเทศลูกเล็ก 2 ถ้วย   6. ดอกงิ้วแห้งแช่น้ำข้ามคืน</Text>
      <Text style={styles.text}>7. น้ำมันพืช 3 ช้อนโต๊ะ      8. พริกแดงแห้ง 1/2 ถ้วย</Text>
      <Text style={styles.text}>9. รากผักชี 3 - 4 ราก      10. กระเทียม 10 กลีบ</Text>
      <Text style={styles.text}>11. หอมแดง 7 หัว         12. ลูกผักชี 1 ช้อนชา</Text>
      <Text style={styles.text}>13. กะปิ 1 ช้อนโต๊ะ        14. เกลือ 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>15. เต้าเจี้ยว 2 ช้อนโต๊ะ     16. ตะไคร้ 3 ช้อนโต๊ะ </Text>
      <Text style={styles.text}>17. ถั่วเน่าย่าง 2 แผ่น       18. น้ำปลา 4 ช้อนโต๊ะ </Text>
      <Text style={styles.text}>19. น้ำเปล่า</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>1. นำพริกแดงแห้งมาคั่วไฟอ่อน ๆ พอหอม นำไปโขลกกับรากผักชี กระเทียม หอมแดง ลูกผักชี เกลือ ตะไคร้ ถั่วเน่าย่าง อย่างละเอียด เติมกะปิ ตำอีกครั้งให้เป็นเนื้อเดียวกัน </Text>
      <Text style={styles.text}>2. ใส่น้ำมัน นำพริกแกงที่ได้มาผัดจนหอม ใส่หมูซับซี่โครงหมูลงไปผัดพอสุก เติมมะเขือเทศลงไปผัดต่อ เติมน้ำเปล่าเคี่ยวตอจนกระดูกหมูนุ่มปรุงรสด้วย เต้าเจี้ยว น้ำปลา ใส่ดอกงิ้วต้มจนดอกงิ้วนุ่ม เร่งไปแล้วค่อยเติมเลือดหมูหั่นลงไป</Text>
      <Text style={styles.text}>3. เมื่อเลือดสุกดีปิดไฟ นำน้ำเงี้ยวที่ได้ไปราดบนเส้นขนมจีนทานคู่กับกระเทียมเจียว ผักกะหล่ำซอย ถั่วฝักยาว ผักกาดดอง ต้นหอมผักชี แคบหมู ถั่งงอก มะนาว พริกแห้งคั่วลำแต้ ๆ เจ้า</Text>
      <Text style={styles.text}> <Text style={styles.highlightText}>Tip</Text>: ควรนำพริกแห้งไปคั่วไฟอ่อน ๆ ก่อนนำมาตำจะทำให้หอมอร่อยมากยิ่งขึ้นค่า </Text>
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
    top: 50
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

export default North1;
