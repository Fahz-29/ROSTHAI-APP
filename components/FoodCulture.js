import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Image,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/FontAwesome";

const regions = [
  {
    name: "ภาคเหนือ",
    description: `ภาคเหนือมีประวัติความเป็นมาที่เกี่ยวข้องกับอาณาจักรล้านนา ซึ่งได้รับอิทธิพลจากไทยใหญ่ พม่า และจีนยูนนาน ส่งผลให้วัฒนธรรม อาหาร และขนบธรรมเนียมแตกต่างจากภาคอื่นๆ ลักษณะภูมิประเทศเป็นภูเขาสูง อากาศเย็น ทำให้ชาวเหนือมีวิถีชีวิตที่เน้นการใช้ทรัพยากรธรรมชาติและนิยมอาหารที่ให้ความอบอุ่นแก่ร่างกาย เช่น อาหารประเภทแกงและยำสมุนไพร
อาหารที่โดดเด่นของภาคเหนือ ได้แก่ ข้าวซอย ซึ่งได้รับอิทธิพลจากพม่า เป็นก๋วยเตี๋ยวที่มีน้ำแกงกะทิรสเข้มข้น รับประทานกับเส้นบะหมี่กรอบและเครื่องเคียง เช่น หอมแดง ผักดอง และมะนาว นอกจากนี้ยังมี แกงฮังเล ซึ่งเป็นแกงหมูที่มีกลิ่นหอมของเครื่องเทศ และ น้ำพริกหนุ่ม ที่รับประทานคู่กับแคบหมูและผักสด
วัฒนธรรมอาหารของภาคเหนือมีเอกลักษณ์เฉพาะคือ การรับประทานแบบขันโตก ซึ่งเป็นการนั่งล้อมวงทานอาหารบนถาดไม้กลม อาหารส่วนใหญ่มักมีรสชาติกลมกล่อม ไม่เผ็ดจัด และนิยมใช้วิธีการหมักดอง เช่น แหนม ไส้อั่ว และผักกาดดอง นอกจากนี้ชาวเหนือยังนิยมรับประทาน ข้าวเหนียว เป็นหลัก ซึ่งสะท้อนถึงวิถีชีวิตที่ผูกพันกับการเกษตรและวัฒนธรรมดั้งเดิม`,
  },
  {
    name: "ภาคอีสาน",
    description: `ภาคอีสานมีรากฐานทางวัฒนธรรมที่ได้รับอิทธิพลจากอาณาจักรขอมและลาว วิถีชีวิตของชาวอีสานผูกพันกับแม่น้ำโขงและพื้นที่แห้งแล้ง ทำให้เกิดวัฒนธรรมการกินที่เน้นการถนอมอาหาร เช่น การหมัก การย่าง และการตากแห้ง อาหารส่วนใหญ่มีรสชาติจัดจ้าน เค็ม เปรี้ยว และเผ็ด เนื่องจากนิยมใช้พริก ปลาร้า และมะนาวในการปรุงอาหารอาหารที่โดดเด่นของภาคอีสาน ได้แก่ ส้มตำ ซึ่งเป็นอาหารที่มีชื่อเสียงระดับโลก มีรสเปรี้ยว เผ็ด และหวาน เคล้ากับปลาร้า หรือน้ำปลาธรรมดา ลาบและน้ำตก เป็นอาหารประเภทเนื้อสัตว์สับปรุงรสด้วยข้าวคั่ว น้ำมะนาว และพริกป่น นอกจากนี้ยังมี ไก่ย่าง และ แจ่วบอง ซึ่งเป็นน้ำพริกปลาร้าหมักที่ให้รสชาติกลมกล่อม
    วัฒนธรรมอาหารของภาคอีสานสะท้อนถึงวิถีชีวิตที่เรียบง่ายและใช้ทรัพยากรจากธรรมชาติอย่างคุ้มค่า อาหารมักรับประทานคู่กับ ข้าวเหนียว และนิยมใช้ภาชนะจากไม้ไผ่ เช่น กระติ๊บข้าวเหนียว นอกจากนี้ยังมีประเพณีกินข้าวร่วมกันในครอบครัว หรือหมู่บ้าน เพื่อสร้างความสัมพันธ์อันแน่นแฟ้น`,
  },
  {
    name: "ภาคกลาง",
    description: `ภาคกลางเป็นศูนย์กลางทางเศรษฐกิจและวัฒนธรรมของไทยมาตั้งแต่อดีต มีแม่น้ำเจ้าพระยาไหลผ่าน ทำให้มีความอุดมสมบูรณ์ด้านเกษตรกรรม อาหารของภาคกลางได้รับอิทธิพลจากจีน อินเดีย และตะวันตก ผสมผสานกับวัฒนธรรมไทยแบบดั้งเดิม อาหารภาคกลางมักมีรสชาติกลมกล่อม ครบรส ทั้งเปรี้ยว หวาน เค็ม และเผ็ด
อาหารที่โดดเด่นของภาคกลาง ได้แก่ แกงเขียวหวาน ซึ่งเป็นแกงที่มีรสชาติเข้มข้นจากพริกแกงเขียวหวานและกะทิ ต้มยำกุ้ง ซึ่งเป็นซุปไทยที่มีรสชาติเปรี้ยว เผ็ด หอมเครื่องสมุนไพร ผัดไทย อาหารจานเดียวที่เป็นที่นิยมทั่วโลก และ ห่อหมก ซึ่งเป็นอาหารทะเลปรุงรสด้วยเครื่องแกงแล้วนำไปนึ่งในใบตอง
วัฒนธรรมอาหารของภาคกลางมีความประณีตและพิถีพิถันในการปรุงอาหาร นิยมใช้วัตถุดิบสดใหม่ และมักมีการจัดสำรับอาหารที่มีความสวยงาม เช่น สำรับไทย ที่จัดเรียงอาหารหลายชนิดในมื้อเดียวเพื่อให้รสชาติสมดุล นอกจากนี้ยังมีวัฒนธรรมการทำขนมไทย เช่น ทองหยิบ ทองหยอด และฝอยทอง ซึ่งได้รับอิทธิพลจากโปรตุเกส`,
  },
  {
    name: "ภาคใต้",
    description: `ภาคใต้มีประวัติศาสตร์ที่เชื่อมโยงกับอาณาจักรศรีวิชัยและเส้นทางการค้าทางทะเล จึงได้รับอิทธิพลจากมาเลเซีย อินเดีย และตะวันออกกลาง อาหารใต้มีรสชาติจัดจ้าน เน้นความเผ็ดจากพริกและความหอมจากเครื่องเทศ เช่น ขมิ้น กะปิ และใบมะกรูด ภูมิภาคนี้มีแนวชายฝั่งยาว ทำให้อาหารทะเลเป็นส่วนสำคัญของอาหารใต้
อาหารที่โดดเด่นของภาคใต้ ได้แก่ แกงไตปลา ซึ่งเป็นแกงเข้มข้นที่ทำจากไตปลาหมัก มีรสเค็ม เผ็ด และเข้มข้น ข้าวยำ อาหารสุขภาพที่รวมสมุนไพรหลายชนิด รับประทานกับน้ำบูดู หมูฮ้อง เป็นหมูสามชั้นตุ๋นซีอิ๊วที่ได้รับอิทธิพลจากจีน และ สะตอผัดกะปิ ที่มีเอกลักษณ์เฉพาะตัวด้วยรสขมของสะตอและความหอมของกะปิ
วัฒนธรรมอาหารของภาคใต้มีความเป็นเอกลักษณ์จากการใช้วัตถุดิบท้องถิ่นและเครื่องเทศเข้มข้น อาหารใต้ส่วนใหญ่มักมีรสเผ็ดร้อนเพื่อช่วยให้ร่างกายปรับตัวกับสภาพอากาศร้อนและชื้น นอกจากนี้ยังมีวัฒนธรรมการรับประทานอาหารที่ได้รับอิทธิพลจากชาวมุสลิม เช่น โรตี มะตะบะ และแกงกะหรี่ ซึ่งสะท้อนถึงความหลากหลายทางวัฒนธรรมของภาคใต้`,
  },
];

const FoodCulture = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const navigation = useNavigation();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Back button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="chevron-left" size={25} color="#b2422d" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        {/* Logo */}
        <Image source={require("../assets/foodcul.png")} style={styles.logo} />

        {/* Food Culture Title */}
        <Text style={styles.title}>Food Culture</Text>

        {/* Region Buttons */}
        <View style={styles.buttonContainer}>
          {regions.map((region, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.button,
                { backgroundColor: getRegionColor(region.name) },
              ]}
              onPress={() => setSelectedRegion(region)}
            >
              <Text style={styles.buttonText}>{region.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      // Modal showing region details
      <Modal
        transparent={true}
        visible={!!selectedRegion}
        animationType="slide"
        onRequestClose={() => setSelectedRegion(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{selectedRegion?.name}</Text>
            <ScrollView contentContainerStyle={styles.modalTextContainer}>
              <Text style={styles.modalText}>
                {selectedRegion?.description}
              </Text>
            </ScrollView>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedRegion(null)}
            >
              <Text style={styles.closeButtonText}>ปิด</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

// Function to determine region color
const getRegionColor = (regionName) => {
  switch (regionName) {
    case "ภาคเหนือ":
      return "#FF6347"; // Tomato
    case "ภาคกลาง":
      return "#FFD700"; // Gold
    case "ภาคอีสาน":
      return "#32CD32"; // LimeGreen
    case "ภาคใต้":
      return "#4682B4"; // SteelBlue
    default:
      return "#FF6347"; // Default to Tomato
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginTop: 0,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#b2422d",
    textAlign: "center",
    textShadowColor: "#FF6347",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },
  button: {
    width: 140,
    height: 120,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    marginBottom: 20,
    bottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 23,
    fontWeight: "bold",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 12,
    width: 320,
    maxHeight: 600, // Limit the height of the modal
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },

  modalTextContainer: {
    maxHeight: 1500, // Limit the height for scrolling
    marginTop: 10,
  },

  modalText: {
    fontSize: 20,
  },

  modalTitle: {
    fontSize: 26, // ปรับขนาดเป็น 26 หรือขนาดที่คุณต้องการ
    fontWeight: "bold",
    color: "#b2422d",
    textAlign: "center",
    marginBottom: 10, // ระยะห่างด้านล่าง
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: "#b2422d",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginLeft: 20,
    marginTop: 30,
  },
  backText: {
    fontSize: 18,
    marginLeft: 10,
    color: "#b2422d",
    fontWeight: "bold",
  },
});

export default FoodCulture;
