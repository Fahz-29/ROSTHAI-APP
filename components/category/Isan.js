import React, { useState } from "react";
import {
  View,
  Image,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome"; // Import Icon

const initialData = [
  {
    id: "1",
    image: require("../../assets/Isan1.jpg"),
    text: "ส้มตำ",
    description: "ส้มตำเป็นเมนูยอดนิยมที่มีหลากหลายรูปแบบ เริ่มจากตำปลาร้าของอีสานที่มีรสจัดจ้านจากปลาร้า มะกอก และกระถิน ไปจนถึงตำไทยของภาคกลางที่รสชาติเปรี้ยวหวานจากน้ำตาลปี๊บและน้ำมะนาว รวมถึงตำซั่ว (ส้มตำผสมเส้นขนมจีน) ตำข้าวโพด ตำแตง และตำผลไม้ ทุกแบบมักเสิร์ฟพร้อมข้าวเหนียวหรือขนมจีนเพื่อเพิ่มความอร่อย",
  },
  {
    id: "2",
    image: require("../../assets/Isan2.jpg"),
    text: "ลาบ",
    description: "อาหารอีสานขึ้นชื่ออีกจาน ทำจากเนื้อสัตว์บดคลุกกับข้าวคั่ว หอมแดง ต้นหอม ใบสะระแหน่ เสริมรสด้วยพริก น้ำมะนาว และน้ำปลาหรือปลาร้า เนื้อที่ใช้โดยมากจะเป็นหมู วัว ไก่ หรือเป็ด แต่บางพื้นที่ก็ใช้เนื้อสัตว์ที่หาได้ในท้องถิ่นอีกด้วย นอกจากนี้ ยังมีเมนูลาบเลือดที่ผสมเลือดวัวหรือหมูสด เช่นเดียวกับอาหารอีสานอื่น ๆ นอกจากนั้นคนไทยยังชอบรับประทานลาบคู่กับข้าวเหนียวนึ่ง ในปัจจุบันบางร้านยังมีเมนูลาบทอดที่นำวัตถุดิบลาบมาปั้นเป็นก้อนกลมแล้วนำไปทอดกรอบ เกิดเป็นลาบทอดแสนอร่อยด้วย",
  },
  {
    id: "3",
    image: require("../../assets/Isan3.jpg"),
    text: "ไส้กรอกอีสาน",
    description: "ไส้กรอกอีสานมาจากการนำเนื้อ มัน และหนังหมูมาบด จากนั้นใส่ข้าวสวยเพื่อให้เกิดกระบวนการหมัก ทิ้งไว้ระยะสั้น ๆ แค่ 2-3 วันพอให้มีรสเปรี้ยวเล็ก ๆ ระหว่างทำยังปรุงรสด้วยกระเทียม เกลือ และพริกไทย เหมาะกินเป็นของว่างแสนอร่อย คู่กับพริก ขิง และกะหล่ำปลี",
  },
];

const Isan = ({ navigation }) => {
  const [NorthData] = useState(initialData);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handlePress = (item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleBackPress = () => {
    navigation.goBack(); // ใช้สำหรับกลับไปยังหน้าก่อนหน้า
  };

  return (
    <View style={styles.container}>
      {/* ปุ่ม Back */}
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Icon name="chevron-left" size={25} color="#b2422d" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>ภาคอีสาน</Text>
      <FlatList
        data={NorthData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handlePress(item)}
            style={styles.imageContainer}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.imageText}>{item.text}</Text>
          </TouchableOpacity>
        )}
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalContainer}>
          {/* Close Icon */}
          <Icon
            name="times"
            size={30}
            color="#b2422d"
            style={styles.closeIcon}
            onPress={handleCloseModal}
          />
          <Text style={styles.modalTitle}>Food Details</Text>
          {selectedItem && (
            <>
              <Image source={selectedItem.image} style={styles.modalImage} />
              <Text style={styles.modalText}>{selectedItem.text}</Text>
              {selectedItem.description ? (
                <Text style={styles.modalDescription}>
                  {selectedItem.description}
                </Text>
              ) : null}
            </>
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fef0e1",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 10,
    marginRight: 300
  },
  backText: {
    fontSize: 18,
    marginLeft: 10,
    color: "#b2422d",
    fontWeight: "bold",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#b2422d",
    marginBottom: 23,
  },
  listContainer: {
    alignItems: "center",
  },
  imageContainer: {
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    width: 250,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 50
  },
  image: {
    width: 220,
    height: 120,
    borderRadius: 8,
    resizeMode: "cover",
  },
  imageText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    marginTop: 10,
    textAlign: "center",
  },

  // Modal
  modalContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    marginTop: 70,
  },
  modalTitle: {
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 20,
  },
  modalImage: {
    width: 270,
    height: 160,
    borderRadius: 8,
    resizeMode: "cover",
  },
  modalText: {
    fontSize: 23,
    marginTop: 10,
    textAlign: "center",
    fontWeight: "bold",
  },
  modalDescription: {
    fontSize: 21,
    color: "#555",
    marginTop: 15,
    textAlign: "center",
  },
  closeIcon: {
    position: "absolute",
    bottom: 760,
    right: 20,
  },

});

export default Isan;
