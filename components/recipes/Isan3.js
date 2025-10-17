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

const Isan3 = () => {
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

      <Text style={styles.title}>ไส้กรอกอีสาน</Text>
      <Image source={require("../../assets/Isan3.jpg")} style={styles.image} />
      <Text style={styles.text}>
        1. หมูสามชั้นหรือหมูสันใน (ประมาณ 200 กรัม)
        *หากใช้หมูติดมันจะทำให้หอมมากขึ้นสามารถเลือกชนิดหมูตามที่ชอบได้เลย
      </Text>
      <Text style={styles.text}>2. ข้าวเจ้าหุงสุก (ประมาณ 1 ถ้วย)</Text>
      <Text style={styles.text}>3. กระเทียมสับ (ประมาณ 2-3 ช้อนโต๊ะ)</Text>
      <Text style={styles.text}>4. พริกไทยป่น (ประมาณ 2 ช้อนชา)</Text>
      <Text style={styles.text}>5. รากผักชี 2 ราก</Text>
      <Text style={styles.text}>6. เกลือ (ประมาณ 2 ช้อนชา)</Text>
      <Text style={styles.text}>7. น้ำมันพืช (สำหรับผัดส่วนผสม)</Text>
      <Text style={styles.text}>8. น้ำตาลทราย 1/2 + 1 ช้อนชา</Text>
      <Text style={styles.text}>9. ซอสหอยนางรม 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>10. ผงปรุงรสหมู 1/2 ช้อนชา</Text>
      <Text style={styles.text}>11. ไส้แห้ง หรือ ไส้หมักเหลือ 2 -3 เส้น</Text>
      <Text style={styles.text}>12. เชื่อกสำหรับมัด</Text>
      <Text style={styles.text}>13. ไม้เสียบ</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>
        1. นำรากผักชีและพริกไทยดำ โขลกเข้ากันให้ละเอียด
        ผสมเข้ากับเนื้อหมูบดหรือสับละเอียด ใส่ในชามผสม
      </Text>
      <Text style={styles.text}>
        2. ปรุงรสด้วยเกลือป่น น้ำตาลทราย ซอสหอยนางรม ผงปรุงรสหมู
        ขยำรวมกันให้เข้าเนื้อหมู และใส่ข้าวสวยหุงสุกลงไป
      </Text>
      <Text style={styles.text}>
        3. ออกแรงนวดให้เนื้อหมูคลุกกับข้าวอย่างละเอียด
      </Text>
      <Text style={styles.text}>
        4. นำไส้แห้งหรือไส้หมักเกลือ ล้างให้สะอาด
        นำเชือกมัดด้านหนึ่งและนำกรวยมาวางที่ไส้ด้านหนึ่ง
        เพื่อสะดวกในการนำหมูที่หมักได้ยัดลงไปในไส้
      </Text>
      <Text style={styles.text}>
        5. นำเชือกมามัดแบ่งส่วนตามต้องการ หากไส้พองลมให้นำไม้จิ้มฟัน ทำให้ลมออก
        เพื่อป้องกันไส้แตกเวลาย่าง
      </Text>
      <Text style={styles.text}>
        6. หลังจากนั้นนำไส้ที่ได้ตากแดด ตากลม เป็นเวลา 1-2 วัน
        ก็สามารถนำมาย่างรับประทานได้แล้ว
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

export default Isan3;
