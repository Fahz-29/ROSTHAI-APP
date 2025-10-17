import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native"; // เพิ่มการ import TouchableOpacity
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native"; // ใช้ useNavigation

const North3 = () => {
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

      <Text style={styles.title}>แกงฮังเล</Text>
      <Image source={require("../../assets/North3.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. เนื้อสันคอหมูหั่นเต๋า 300 กรัม</Text>
      <Text style={styles.text}>2. เนื้อหมูสามชั้นหั่นเต๋า 200 กรัม </Text>
      <Text style={styles.text}>3. น้ำตาลทราย</Text>
      <Text style={styles.text}>4. น้ำมะขามเปียก 3 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>5. ขิงซอย 1/2 ถ้วย</Text>
      <Text style={styles.text}>6. กระเทียม 1/2 ถ้วย</Text>
      <Text style={styles.text}>7. ถั่วลิสงคั่ว 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>8. สับปะรด 2 ช้อนโต๊ะ </Text>
      <Text style={styles.text}>9. พริกแห้ง 7 เม็ด</Text>
      <Text style={styles.text}>10. หอมแดง 3 หัว</Text>
      <Text style={styles.text}>11. กระเทียม 20 กลีบ</Text>
      <Text style={styles.text}>12. ตะไคร้ซอย 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>13. ข่าซอย 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>14. เกลือ 1 ช้อนชา</Text>
      <Text style={styles.text}>15. กะปิหยาบ 1/2 ช้อนโต๊ะ</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>1. ตำพริกแกงนำพริกแห้ง ข่าซอย กระเทียม ตะไคร้ซอย หอมแดง และเกลือ โขลกรวมกันให้ละเอียด หลังจากนั้นใส่กะปิหยาบลงไป โขลกให้ทุกอย่างเข้ากัน ตักขึ้นพักไว้</Text>
      <Text style={styles.text}>2. นำพริกแกงที่ขโลกไว้มาผสมกับสับปะรด เนื้อสันคอหมูหั่นเต๋า และเนื้อหมูสามชั้นหั่นเต๋า คลุกเคล้าให้เข้ากัน หมักประมาณ 1 ชั่วโมง </Text>
      <Text style={styles.text}>3. ปรุงแกงฮังเล
นำหมูที่หมักไว้มาตั้งไฟ ใส่น้ำเล็กน้อย ผัดต่อจนหมูเริ่มสุก คอยเติมน้ำเรื่อยๆ เคี่ยวต่อจนหมูเปื่อยได้ที่
ปรุงรสด้วยน้ำมะขามเปียก หลังจากนั้นใส่กระเทียม และขิงซอย คนให้ทุกอย่างเข้ากัน เคี่ยวต่ออีกสักครู่
สุดท้ายใส่ถั่วลิสงคั่ว ปล่อยให้เดือดต่ออีก 15 นาที ตักแกงฮังเลเสิร์ฟได้เลย 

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

export default North3;
