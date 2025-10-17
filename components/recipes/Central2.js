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

const Central2 = () => {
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

      <Text style={styles.title}>แกงมัสมั่น</Text>
      <Image
        source={require("../../assets/Central2.jpg")}
        style={styles.image}
      />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. ถั่วลิสงคั่ว 80 กรัม</Text>
      <Text style={styles.text}>2. ไก่ 2 น่อง</Text>
      <Text style={styles.text}>3. มันฝรั่ง 1 หัว</Text>
      <Text style={styles.text}>4. หอมหัวใหญ่ 1-2 หัว</Text>
      <Text style={styles.text}>5. หัวกะทิ 1 ถ้วย</Text>
      <Text style={styles.text}>6. พริกแกงมัสมั่น 100 กรัม</Text>
      <Text style={styles.text}>7. หางกะทิ 4 ถ้วย</Text>
      <Text style={styles.text}>8. อบเชย 3-4 แท่ง (ไม่มีไม่ต้องใส่ได้)</Text>
      <Text style={styles.text}>9. ดอกโป๊ยกั๊ก 4-5 ดอก (ไม่มีไม่ต้องใส่ได้)</Text>
      <Text style={styles.text}>10. น้ำปลา 3 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>11. น้ำมะขามเปียก 3 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>12. น้ำตาลปี๊บ 2 ช้อนโต๊ะ</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>
        1. ตั้งกระทะใช้ไฟอ่อนเพื่อคั่วถั่วลิสงให้สุก
      </Text>
      <Text style={styles.text}>
        2. นำถั่วที่คั่วแล้วมายี ๆ ให้เปลือกหลุดออกให้หมด
      </Text>
      <Text style={styles.text}>
        3. เตรียมหั่นมันฝรั่ง หอมใหญ่ และน่องไก่ เป็นชิ้นไม่ต้องเล็กมาก
      </Text>
      <Text style={styles.text}>
        4. ตั้งกระทะใช้ไฟปานกลาง ใส่หัวกะทิและพริกแกงมัสมั่นลงไป
        ผัดให้กะทิแตกมัน
      </Text>
      <Text style={styles.text}>
        5. ใส่น่องไก่ลงไป ตามด้วยมันฝรั่งและหอมหัวใหญ่
      </Text>
      <Text style={styles.text}>
        6. ผัดให้เข้ากันสักครู่หนึ่งแล้วจึงใส่หางกะทิ ตั้งไว้ให้เดือด
      </Text>
      <Text style={styles.text}>
        7. หลังเดือดแล้วให้เบาไฟ ใส่โป๊ยกั๊ก อบเชย และถั่วคั่ว ลงไปตุ๋นประมาณ 30
        นาที หรือจนกว่าไก่เปื่อยนุ่ม
      </Text>
      <Text style={styles.text}>
        8. เมื่อไก่นุ่มแล้วปรุงรสด้วยน้ำปลา น้ำมะขามเปียก และน้ำตาลปี๊บ
        คนให้เข้ากันและชิมรสชาติ ถ้ารสชาติพอใจแล้วให้ปิดไฟพร้อมเสิร์ฟได้เลย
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

export default Central2;
