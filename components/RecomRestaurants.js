import React, { useState, useRef } from "react";
import {
  View,
  Image,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const initialRestaurants = [
  {
    id: "1",
    image: require("../assets/Res1.png"),
    name: "Ginprik-กินพริก (ภาคกลาง)",
    description: `ร้านอาหารไทยแท้สูตรโบราณที่ครบเครื่องทั้งรสชาติและบรรยากาศ ตัวร้านตกแต่งเป็นสไตล์ loft มีโซนห้องส่วนตัวสำหรับจัดงานเลี้ยง เมนูแนะนำต้องยกให้ "เซตแกงคั่วปู" แกงคั่วใบชะพลูเสิร์ฟพร้อมเส้นหมี่ น้ำแกงเข้มข้นถึงเครื่อง ใบชะพลูและเนื้อปูแบบแน่นชาม ต่อด้วย "เมี่ยงปลากะพง" ถาดใหญ่สะใจ ปลาทอดกรอบนอกนุ่มใน เสิร์ฟพร้อมเครื่องเคียงและน้ำจิ้มรสเด็ด ปิดท้ายด้วยของหวานอย่าง "มะกรูดลอยแก้ว" หอมหวานสดชื่น และที่ร้านมีดนตรีสดทุกวันศุกร์ - วันอาทิตย์ 
  เวลาเปิดร้าน
  จันทร์	11:00 - 20:30
  พุธ - อาทิตย์	11:00 - 20:30`,
  },
  {
    id: "2",
    image: require("../assets/Res2.png"),
    name: "ห้องทานข้าวสุพรรณิการ์ ท่าเตียน (Supanniga Eating Room Tha Tien)  (ภาคกลาง)",
    description: `สุพรรณิการ์พร้อมนำเสนอประสบการณ์ใหม่ให้คนรักอาหารไทยได้สัมผัสถึงรสชาติต้นตำรับอีกครั้งกับ Supanniga Eating Room by Khunyai X Roots Coffee ห้องอาหารไทยสไตล์ดั้งเดิมสาขาท่าเตียน ภายใต้คอนเซ็ปต์ All Day Dining ที่สร้างสรรค์คู่ความอร่อยครั้งใหม่ร่วมกันกับ Roots Coffee แบรนด์กาแฟยอดเยี่ยมของไทย เพื่อเพิ่มความหลากหลายของทั้งเมนูอาหารและเครื่องดื่มให้ได้ทานกันตลอดทั้งวัน ณ โรงแรมริว่าอรุณ บูทีค โฮเทล ที่ทุกคนจะได้ดื่มด่ำกับมนต์เสน่ห์ย่านพระนคร ทิวทัศน์ริมฝั่งแม่น้ำเจ้าพระยา
เวลาเปิดร้าน
ทุกวัน	08:00 - 20:30`,
  },
  {
    id: "3",
    image: require("../assets/Res3.png"),
    name: "RAKA - ระกา (RAKA cafe'bar)หาดใหญ่ (ภาคใต้)",
    description: `สายแฮงก์เอาต์ห้ามพลาด! พามาร้าน "RAKA - ระกา หาดใหญ่" ร้านนั่งชิลหาดใหญ่ ท่ามกลางบรรยากาศสบาย ๆ ไม่แออัด ที่จอดรถกว้างขวาง มีบริการครบครันทั้งอาหารและเครื่องดื่ม ราคาไม่แพง อาหารรสชาติเข้มข้น จัดจ้านถึงใจ ขอแนะนำกุ้งซอสมะขาม ส้มตำผักทอด ขาหมูเยอรมัน และเมนูอีกมากมาย ยังมีดนตรีสด ให้คุณเพลิดเพลินไปกับเสียงเพลงเพราะ ๆ เหมาะแก่การสังสรรค์กับเพื่อน ๆ พบปะพูดคุย หรือมากินข้าวกับครอบครัว 
เวลาเปิดร้าน
อังคาร - อาทิตย์   17:00 - 23:59 `,
  },
  {
    id: "4",
    image: require("../assets/Res4.png"),
    name: "ร้านยุ้งข้าวหอม (ภาคใต้)",
    description: `อาหารใต้โฉมใหม่ที่ถูกรังสรรค์โดย “เชฟอ้อม -สุจิรา พงษ์มอญ” เจ้าของรางวัล Michelin Guide Young Chef Award คนแรกของประเทศไทย โดยได้วางแนวคิดเรื่องการผสมวัฒนธรรมทั้ง 3 วัฒนธรรม ได้แก่ ไทย-พุทธ, ไทย-มุสลิม และไทย-จีน ทุกเมนู ทุกจานของที่ร้านล้วนคัดสรรวัตถุดิบอย่างดี ไม่ว่าจะเป็นเครื่องแกงที่ส่งตรงมาจากเกาะสมุย เนื้อหมูปลอดสารพิษ ผักปลอดสารเคมีคัดพิเศษ ปูและกุ้งสดใหม่ชิ้นโตเต็มคํา และข้าวสวยพันธุ์ดี อีกทั้งทางร้านยังบรรจงปรุงทุกจานอย่างพิถีพิถัน
เวลาเปิดร้าน
ทุกวัน 10:00-20:00`,
  },
  {
    id: "5",
    image: require("../assets/Res5.png"),
    name: "เฮือนใจ๋ยอง (Huen Jai Yong) (ภาคเหนือ)",
    description: `“เป็นร้านอาหารเมืองที่คุณจะได้เสพย์งานศิลป์ ซื้อสินค้าของฝากพื้นเมือง และยังได้ทานอาหารเมืองเหนืออร่อย ๆ ในบรรยากาศร้านที่จัดได้ว่าสุดยอด สวยงาม ร่มรื่น จึงเป็นร้านที่อยู่ในใจใครหลาย ๆ ท่าน และเหมาะกับการต้อนรับแขกบ้านแขกเมืองได้เป็นอย่างดี “ลาบหมูคั่ว” ทางร้านค่อนข้างทำได้อร่อยลงตัว ใส่กากหมูมาด้วย จานนี้ชอบครับ” (โดยคุณ Slump up) 
เวลาเปิดร้าน
จันทร์	09:00 - 17:00
พุธ - อาทิตย์	09:00 - 17:00`,
  },
  {
    id: "6",
    image: require("../assets/Res6.png"),
    name: "ครัววันดี ลำพูน (ภาคเหนือ)",
    description: `ร้านนี้เป็นร้านอาหารพื้นเมืองขนานแท้ ๆ อาหารจะมาแบบเยอะ รสชาติโบราณ ๆ แนะนำน้ำพริกเห็ดล่มอร่อยมากก ปลานั่งซีอิ๊วลำไยแฟนบอกอร่อย ราคาไม่แพง อาหารได้ไว บริการดี มีที่จอดรถค่ะ ต้องลองให้ได้” (โดยคุณ GogumaCNX) 
เวลาเปิดร้าน
ทุกวัน	08:30 - 20:30 `,
  },
  {
    id: "7",
    image: require("../assets/Res7.png"),
    name: "เปลือกไม้งามเปลือกไม้งาม สาขา อำนาจเจริญ (ภาคอีสาน)",
    description: `ร้านอาหารบรรยากาศดี ที่มาพร้อมเมนูอาหารที่มีกว่า 100 เมนูทั้งไทย, อีสาน และจีน ให้อิ่มเอม แต่ไฮไลต์อยู่ที่ แกงส้มแป๊ะซะปลาช่อน พริกแกงข้มเข้นจัดจ้าน ปลานิลลุยสวน เนื้อแน่นหอมสมุนไพร หรือใครสายอาหารป่าก็มี ผัดเผ็ดปลาไหล, ผัดกะเพรากบ พร้อมเสิร์ฟ 
เวลาเปิดร้าน
ทุกวัน	11:00 - 23:00`,
  },
  {
    id: "8",
    image: require("../assets/Res8.png"),
    name: "เตาถ่านโคขุนโพนยางคำ ธาตุนาเวง (ภาคอีสาน)",
    description: `มีโอกาสได้มาเยือนสกลนคร อย่าพลาดที่จะลิ้มลอง เนื้อโพนยางคำ ที่เป็น signature ของจังหวัดนี้เลยทีเดียว เนื้อย่างบนเตาถ่าน เป็นเอกลักษณ์มากๆ เนื้อนุ่มลิ้น ละลายในปาก แบบไม่เคยกินที่ไหนแล้วดีแบบนี้มาก่อน มีผักให้อีก หลายตะกร้า ทาน 3-4 คน อิ่มเอาเรื่องอยู่ เนื้อใบพาย สั่งแยกมา จานละ 150 ถูกมาก ราคาเบาๆ แถมบริการดี มีโอกาสมาสกลนครอีก จัดอีกแน่ๆ" (โดยคุณ Ton Aor)
เวลาเปิดร้าน
ทุกวัน	11:00 - 23:00`,
  },
];

const RecommendedRestaurants = () => {
  const listRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  // ฟังก์ชันเลื่อนไปทางขวา
  const handleScrollRight = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < initialRestaurants.length) {
      listRef.current.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }
  };

  // ตรวจจับการเลื่อนด้วยนิ้ว และอัปเดต index ใหม่
  const handleMomentumScrollEnd = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / 120); // 120 คือระยะห่างของแต่ละ item
    setCurrentIndex(index);
  };

  // ฟังก์ชันเปิด Modal เมื่อคลิกที่รูป
  const handleImagePress = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setModalVisible(true);
  };

  // ฟังก์ชันปิด Modal
  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedRestaurant(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recommended Restaurants</Text>

        {/* ปุ่มเลื่อนไปทางขวา */}
        <TouchableOpacity
          onPress={handleScrollRight}
          disabled={currentIndex === initialRestaurants.length - 1}
        >
          <Icon
            name="chevron-right"
            size={20}
            color={
              currentIndex === initialRestaurants.length - 1
                ? "#ccc"
                : "#b2422d"
            }
          />
        </TouchableOpacity>
      </View>

      <FlatList
        ref={listRef}
        horizontal
        data={initialRestaurants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleImagePress(item)}>
            <View style={styles.imageContainer}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.imageText} numberOfLines={1} ellipsizeMode="tail">
                {item.name}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        getItemLayout={(data, index) => ({
          length: 120,
          offset: 120 * index,
          index,
        })}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd} // ตรวจจับการเลื่อน
      />

      {/* Modal สำหรับแสดงรายละเอียดร้าน */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseModal}
      >
        <TouchableWithoutFeedback onPress={handleCloseModal}>
          <View style={styles.modalBackground}>
            <View style={styles.modalContainer}>
              {selectedRestaurant && (
                <>
                  <Image
                    source={selectedRestaurant.image}
                    style={styles.modalImage}
                  />
                  <Text style={styles.modalTitle}>
                    {selectedRestaurant.name}
                  </Text>
                  <Text style={styles.modalDescription}>
                    {selectedRestaurant.description}
                  </Text>
                  <TouchableOpacity
                    onPress={handleCloseModal}
                    style={styles.closeButton}
                  >
                    <Text style={styles.closeButtonText}>Close</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#b2422d",
  },
  imageContainer: {
    alignItems: "center",
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 5,
  },
  image: {
    width: 100,
    height: 80,
    borderRadius: 8,
    resizeMode: "cover",
  },
  imageText: {
    marginTop: 5,
    color: "#000",
    fontSize: 16,
    width: 100, // Ensure this is defined for proper truncation
    textAlign: "center", // Optional: centers the text
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: 300,
    alignItems: "center",
  },
  modalImage: {
    width: 200,
    height: 150,
    borderRadius: 10,
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#b2422d",
    marginBottom: 10,
  },
  modalDescription: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: "#b2422d",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
  },
});

export default RecommendedRestaurants;