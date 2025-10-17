import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native"; // เพิ่มการ import TouchableOpacity
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native"; // ใช้ useNavigation

const North2 = () => {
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

      <Text style={styles.title}>ลาบเหนือ</Text>
      <Image source={require("../../assets/North1.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. เนื้อหมูสับละเอียด 250 กรัม</Text>
      <Text style={styles.text}>2. เลือดหมู 1 ถ้วย</Text>
      <Text style={styles.text}>3. หนังหมูต้มสุก 50 กรัม</Text>
      <Text style={styles.text}>4. เครื่องในหมูต้มสุก (ไส้,ไส้อ่อน,ปอด) 100 กรัม</Text>
      <Text style={styles.text}>5. ผักแพว 10 กรัม</Text>
      <Text style={styles.text}>6. พริกลาบเหนือ 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>7. ใบตะไคร้ 1 กำมือ</Text>
      <Text style={styles.text}>8. น้ำปลา 1 ช้อนโต๊ะ </Text>
      <Text style={styles.text}>9. ผงชูรส 1 ช้อนชา</Text>
      <Text style={styles.text}>10. เกลือ 1 ช้อนชา</Text>
      <Text style={styles.text}>11. ต้นหอมซอย ผักชี ตามชอบ</Text>
      <Text style={styles.text}>12. กระเทียมเจียว ตามชอบ</Text>
      <Text style={styles.text}>13. หอมเจียว ตามชอบ</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>1. เตรียมชามผสม ใส่เลือดหมู และ ใบตะไคร้ ลงไป จากนั้น ใช้มือขยำใบตะไคร้กับเลือดหมู ให้เลือดหมูไม่มีกลิ่นเหม็น</Text>
      <Text style={styles.text}>2. ใส่พริกลาบเหนือลงไป ตามด้วย น้ำปลา ผงชูรส เกลือ คนให้ละลายเข้ากัน
จากนั้น ใส่ผักแพว เนื้อหมูสับละเอียด หนังหมูต้มสุก เครื่องในหมูต้มสุก คลุกเคล้าส่วนผสมทุกอย่างให้เข้ากัน</Text>
      <Text style={styles.text}>3. ตักเสิร์ฟใส่ชาม โรยหน้าด้วย ต้นหอมซอย ผักชี กระเทียมเจียว หอมเจียว ตามชอบ เป็นอันเสร็จ</Text>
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

export default North2;
