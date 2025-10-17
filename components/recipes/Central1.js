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

const Central1 = () => {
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

      <Text style={styles.title}>ต้มยำกุ้ง</Text>
      <Image
        source={require("../../assets/Central1.jpg")}
        style={styles.image}
      />
      <Text style={styles.subtitle}>ส่วนผสม :</Text>
      <Text style={styles.text}>1. กุ้งแชบ๊วย 200 กรัม</Text>
      <Text style={styles.text}>2. น้ำ 3 ถ้วย</Text>
      <Text style={styles.text}>3. ข่าแก่ปอกเปลือกหั่นแว่น 5 ชิ้น</Text>
      <Text style={styles.text}>4. ตะไคร้หั่นท่อนบุบ 3 ต้น</Text>
      <Text style={styles.text}>5. ใบมะกรูดฉีก 3 ใบ</Text>
      <Text style={styles.text}>6. คนอร์ซุปก้อนต้มยำ 2 ก้อน</Text>
      <Text style={styles.text}>7. เห็ดฟางผ่าสี่ 6 ดอก</Text>
      <Text style={styles.text}>8. น้ำพริกเผา 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>9. นมข้นจืด 1/4 ถ้วย + 2 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>10. พริกขี้หนูสวนบุบ 1 ช้อนโต๊ะ</Text>
      <Text style={styles.text}>11. ผักชีฝรั่งซอย 2 ต้น</Text>
      <Text style={styles.text}>12. พริกแห้งเม็ดใหญ่คั่วบิพอแตก 1 เม็ด</Text>
      <Text style={styles.text}>13. หอมแดงเจียวสำหรับโรย</Text>
      <Text style={styles.text}>
        14. ตะไคร้หั่นเฉียงและใบมะกรูดสำหรับตกแต่ง
      </Text>

      <Text style={styles.subtitle}>วิธีทำ :</Text>
      <Text style={styles.text}>
        1. แกะเปลือกกุ้ง เด็ดหัว ไว้หาง ผ่าหลัง ดึงเส้นดำออก ล้างน้ำให้สะอาด
        พักไว้ให้สะเด็ดน้ำ
      </Text>
      <Text style={styles.text}>
        2. ต้มน้ำในหม้อด้วยไฟกลางจนเดือด จากนั้นใส่ข่า ตะไคร้ และใบมะกรูด
        ลงต้มจนกลิ่นหอม
      </Text>
      <Text style={styles.text}>
        3. ใส่คนอร์ซุปก้อนต้มยำ คนจนละลายดี แค่นี้ก็ได้น้ำต้มยำรสจัดจ้าน
        สีสันน่าทานแล้ว
      </Text>
      <Text style={styles.text}>
        4. พอเดือดอีกครั้ง ใส่กุ้งและเห็ดฟาง ลงต้มจนกุ้งเปลี่ยนเป็นสีส้ม
        แสดงว่ากุ้งสุกดีแล้ว
      </Text>
      <Text style={styles.text}>
        5. ใส่น้ำพริกเผา และนมข้นจืดลงไป คนให้ละลายจากนั้นปิดไฟ
      </Text>
      <Text style={styles.text}>
        6. ใส่พริกขี้หนูสวน ผักชีฝรั่ง และพริกแห้งคั่วลงไป
      </Text>
      <Text style={styles.text}>
        7. ตักใส่ถ้วย โรยด้วยหอมแดงเจียว ตะไคร้หั่นเฉียง และใบมะกรูด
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

export default Central1;
