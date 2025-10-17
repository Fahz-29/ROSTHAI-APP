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

const Isan2 = () => {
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

      <Text style={styles.title}>ลาบ</Text>
      <Image source={require("../../assets/Isan2.jpg")} style={styles.image} />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. หมูสับ 300 กรัม</Text>
      <Text style={styles.text}>2. น้ำเปล่า ½ ถ้วย</Text>
      <Text style={styles.text}>3. ต้นหอมซอย 2 ต้น</Text>
      <Text style={styles.text}>4. ใบสะระแหน่ 2 ต้น</Text>
      <Text style={styles.text}>5. ผักชีฝรั่งซอย 2 ต้น</Text>
      <Text style={styles.text}>6. หอมแดงซอย 3 กลีบ</Text>
      <Text style={styles.text}>7. พริกป่น 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>8. น้ำปลา 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>9. น้ำมะนาว 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>10. ข้าวคั่ว 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>11. น้ำตาล ½ ช้อนชา</Text>
      <Text style={styles.text}>12. พริกแห้งทอดสำหรับตกแต่ง</Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>1. รวนหมูสับ</Text>
      <Text style={styles.text}>
        ใส่น้ำเปล่าลงในหม้อ แล้วใส่หมูสับลงไปรวนให้สุก
      </Text>

      <Text style={styles.text}>2. ปรุงรสลาบหมู</Text>
      <Text style={styles.text}>ตักหมูที่รวนแล้วใส่ในชามผสม</Text>
      <Text style={styles.text}>
        ใส่เครื่องปรุง พริกป่น น้ำปลา ข้าวคั่ว และน้ำตาล คลุกเค้าให้เข้ากัน
      </Text>
      <Text style={styles.text}>
        จากนั้นเติมมะนาว ผักชีฝรั่ง หอมแดงซอย ต้มหอม ผักชีฝรั่ง และใบสะระแหน่
        จากนั้นคลุกเคล้าให้เข้ากัน
      </Text>

      <Text style={styles.text}>3. จัดเสิร์ฟ</Text>
      <Text style={styles.text}>
        ตัก “ลาบหมู” ลงใส่จานที่ต้องการจัดเสิร์ฟ ตกแต่งด้วยพริกแห้งทอด
        และใบสะระแหน่ กินคู่กับผักเคียง แค่นี้ก็เสร็จแล้ว!
      </Text>
      <Text style={styles.text}>
        ง่ายสุด ๆ กับเมนู “ลาบหมู” เพียงแค่ไม่กี่ขั้นตอน ของก็เตรียมไม่เยอะ
        แค่นี้เราก็ได้ฟินเหมือนได้ไปกินที่ร้านส้มตำเลยล่ะค่ะ
        ใครจะแอบเอาสูตรลาบหมูสูตรนี้ไปทำขายเราก็ไม่หวงนะจ้ะ
        แต่ถ้าเบื่อลาบหมูแบบเดิม ๆ แล้วเราขอแนะนำเป็น “เปาะเปี๊ยะลาบหมู”
        ก็เด็ดไม่แพ้กัน แถมยังช่วยเพิ่มมูลค่าให้กับเมนูลาบหมูได้ด้วย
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

export default Isan2;
