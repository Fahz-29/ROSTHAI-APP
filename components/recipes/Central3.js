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

const Central3 = () => {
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

      <Text style={styles.title}>ผัดไทย</Text>
      <Image
        source={require("../../assets/Central3.jpg")}
        style={styles.image}
      />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. เส้นจันท์ หรือ เส้นผัดไทย</Text>
      <Text style={styles.text}>2. เต้าหู้เหลือง</Text>
      <Text style={styles.text}>3. ถั่วงอก</Text>
      <Text style={styles.text}>4. ถั่วลิสง</Text>
      <Text style={styles.text}>5. กุ้งแห้ง</Text>
      <Text style={styles.text}>6. กุ้ง</Text>
      <Text style={styles.text}>7. หัวไชโป๊หวานสับ</Text>
      <Text style={styles.text}>8. ใบกระเทียม</Text>
      <Text style={styles.text}>9. ไข่ไก่</Text>
      <Text style={styles.text}>10. มะขามเปียก</Text>
      <Text style={styles.text}>11. น้ำตาลปี๊บ</Text>
      <Text style={styles.text}>12. น้ำปลา</Text>
      <Text style={styles.text}>13. พริกป่น</Text>
      <Text style={styles.text}>14. หัวปลี</Text>
      <Text style={styles.text}>15. น้ำมันพืช</Text>

      <Text style={styles.subtitle}>วิธีปรุงน้ำผัดไทย :</Text>
      <Text style={styles.text}>1. ต้มน้ำร้อน ทิ้งไว้ให้อุ่น</Text>
      <Text style={styles.text}>
        2. ใส่มะขามเปียกผสม ให้ได้น้ำมะขามเปียกมาผสมกับน้ำตาลปี๊บ
      </Text>
      <Text style={styles.text}>3. เติมน้ำปลาผสม</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>
        1. เตรียมวัตถุดิบต่างๆ ไว้ให้พร้อม ก่อนเริ่มผัด
      </Text>
      <Text style={styles.text}>
        2. ตั้งกระทะให้ร้อน ใส่น้ำมันพืช นำกุ้งสดแกะเปลือก แกะหัว ผัดให้ใกล้สุก
        และตักขึ้นพักไว้
      </Text>
      <Text style={styles.text}>
        3. น้ำมันที่เหลือจากการผัดกุ้งไม่ต้องทิ้ง ใส่เต้าหู้เหลืองผัดให้สุก
        ใส่หัวไชโป๊สับ และใส่น้ำผัดไทยที่เตรียมไว้ในปริมาณ 1 ใน 4
        ของเส้นที่เตรียมไว้ และสามารถเติมทีหลังได้
      </Text>
      <Text style={styles.text}>
        4. ใส่เส้นผัดไทยที่ผ่านการแช่น้ำไว้แล้ว ลงในกระทะเมื่อเส้นเริ่มสุก
        ตอกไข่ ขยี้กับเส้น ถ้าแห้งไปก็เติมน้ำผัดไทย
      </Text>
      <Text style={styles.text}>
        5. โรยกุ้งแห้งในขั้นตอนสุดท้าย เติมผัก เช่น ถั่วงอก ใบกระเทียม
      </Text>
      <Text style={styles.text}>
        6. จัดจาน ตักผัดไทยใส่จาน วางกุ้งไว้บนสุด แล้วตักถั่วลิสงคั่ว
        มะนาวผ่าซีก พริกป่น น้ำตาลทราย ใบกระเทียม หัวปลี พร้อมเสิร์ฟ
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
    marginRight: 150,
    width: "50%",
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

export default Central3;
