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

const South3 = () => {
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

      <Text style={styles.title}>คั่วกลิ้งหมู</Text>
      <Image source={require("../../assets/South3.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. เนื้อหมูสับ 250 กรัม</Text>
      <Text style={styles.text}>2. พริกแกงคั่วกลิ้ง 1 ½ ช้อนโต๊ะ</Text>
      <Text style={styles.text}>3. ตะไคร้ซอย 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>4. พริกชี้ฟ้าแดงหั่น 1 เม็ดใหญ่</Text>
      <Text style={styles.text}>5. ใบมะกรูดหั่นฝอย 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>6. พริกไทยอ่อน 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>7. น้ำปลา 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>8. ผงปรุงรส 1/2 ช้อนชา</Text>
      <Text style={styles.text}>9. น้ำมันรำข้าว 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>10. น้ำเปล่า 3 ช้อนโต๊ะ</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>1. ผัดพริกแกง</Text>
      <Text style={styles.text}>
        ตั้งกระทะโดยใช้ไฟกลาง พอกระทะร้อนใส่น้ำมันลงไปตามด้วยพริกแกงคั่วกลิ้ง
        ผัดให้มีกลิ่นหอม
      </Text>

      <Text style={styles.text}>2. ใส่หมูสับ + ปรุงรส</Text>
      <Text style={styles.text}>
        นำหมูสับที่เตรียมไว้ใส่ลงไปค่ะ ผัดให้หมูสับเข้ากับน้ำพริกแกง
        ระหว่างนี้เติมน้ำเปล่าต้มสุกที่เตรียมไว้ค่ะ จะได้ผัดได้ง่ายขึ้น
      </Text>
      <Text style={styles.text}>
        เมื่อส่วนผสมเข้ากันดีแล้ว ปรุงรสด้วยผงปรุงรสและน้ำปลา
        ผัดให้เข้ากันอีกครั้ง
      </Text>
      <Text style={styles.text}>
        นำพริกไทยอ่อน ตะไคร้ซอย ใบมะกรูดซอย และพริกชี้ฟ้าแดง
        ใส่ลงไปผัดให้เข้ากัน เมื่อหมูสุกและทุกอย่างเข้ากันดี ปิดไฟได้เลย
      </Text>

      <Text style={styles.text}>3. จัดเสิร์ฟ</Text>
      <Text style={styles.text}>
        นำคั่วกลิ้งหมูที่สุกแล้วจัดเสิร์ฟใส่จาน ตกแต่งด้วยใบโหระพา
        พริกชี้ฟ้าแดงซอย และใบมะกรูดซอย กินกับผักเครื่องเคียงตามชอบได้เลย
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

export default South3;
