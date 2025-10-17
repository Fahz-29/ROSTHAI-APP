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

const South1 = () => {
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

      <Text style={styles.title}>แกงไตปลา</Text>
      <Image source={require("../../assets/South1.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. ไตปลา หรือพุงปลา 300 กรัม</Text>
      <Text style={styles.text}>
        2. ผักต่าง ๆ เช่น ฟักทอง ถั่วพู ถั่วฝักยาว หน่อไม้ อย่างละ 1 ถ้วย
      </Text>
      <Text style={styles.text}>3. ใบมะกรูด 5 ใบ</Text>
      <Text style={styles.text}>4. ปลาทูย่าง แกะเอาเฉพาะเนื้อ 1 ถ้วย</Text>
      <Text style={styles.text}>5. น้ำเปล่า 6 ถ้วย</Text>
      <Text style={styles.text}>6. น้ำตาลทราย 2 ช้อนชา</Text>
      <Text style={styles.text}>7. พริกแห้งเม็ดใหญ่ 10 เม็ด</Text>
      <Text style={styles.text}>8. ข่า 4 แว่น</Text>
      <Text style={styles.text}>9. ตะไคร้ซอย 3 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>10. กระเทียมกลีบเล็ก 15 กลีบ</Text>
      <Text style={styles.text}>11. พริกไทยเม็ด 1 ช้อนชา</Text>
      <Text style={styles.text}>12. ขมิ้นชันยาว 2 นิ้ว 2 แง่ง</Text>
      <Text style={styles.text}>13. ผิวมะกรูดซอย 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>14. กะปิดี 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>15. ปลาทู แกะเอาเฉพาะเนื้อ 2 ตัว</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>
        1. โขลกส่วนผสมน้ำพริกแกงรวมกันให้ละเอียด ใส่กะปิ และเนื้อปลาทู
        โขลกให้เข้ากันอีกครั้ง
      </Text>
      <Text style={styles.text}>
        2. เทน้ำใส่หม้อ ยกขึ้นตั้งไฟให้เดือด ใส่ไตปลาลงต้ม
        พอเดือดอีกครั้งช้อนฟองออก
      </Text>
      <Text style={styles.text}>3. ใส่พริกแกงที่โขลกไว้ รอจนเดือด</Text>
      <Text style={styles.text}>
        4. จากนั้นใส่หน่อไม้ ฟักทอง และปลาทู รอสักพัก จึงใส่ถั่วพู และถั่วฝักยาว
        เติมน้ำตาลทราย และใบมะกรูด
      </Text>
      <Text style={styles.text}>5. รอจนเดือด ยกลง ตักใส่ชาม พร้อมเสิร์ฟ</Text>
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

export default South1;
