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
    image: require("../../assets/South1.jpg"),
    text: "แกงไตปลา",
    description: "ต้นตำรับ แกงไตปลา แบบจัดจ้าน ต้องเป็นแกงไตปลาจากภาคใต้เท่านั้น อาหารพื้นเมืองภาคใต้ที่ไม่ได้ทำจาก ไตปลา แต่มาจาก พุงปลา เช่น ปลาดุก ปลาช่อน ปลาทู นำไปหมักด้วยเกลือ ซึ่งถือเป็นวิธีการถนอมอาหารของคนใต้ เลือกใส่ผักสดได้แบบไม่ต้องยั้ง ทั้งถั่วฝักยาว ฟักทอง และมะเขือเปราะ รสชาติของน้ำแกงจะมีความเผ็ดและเค็ม กินกับข้าวสวยร้อน ๆ หรือกินคู่กับขนมจีน ก็หรอยแรง",
  },
  {
    id: "2",
    image: require("../../assets/South2.jpg"),
    text: "ใบเหลียงผัดไข่",
    description: "ผักเหลียงเป็นผักพื้นบ้าน ที่พบมากในภาคใต้ของประเทศไทย ใบมีสีเขียวสด ปลูกง่าย หาซื้อได้ง่าย สามารถนำมาทำอาหารได้หลากหลายเมนู ไม่ว่าจะเป็น ผักเหลียงลวกจิ้มน้ำพริก, ผักเหลียงต้มกะทิ, แกงเลียงผักเหลียงใส่กุ้ง หรือจะนำไปทำเป็นเมนู ใบเหลียงผัดไข่ ก็สามารถทำได้ อีกทั้งยังเป็นอาหารภาคใต้ที่หลายคนชื่นชอบ",
  },
  {
    id: "3",
    image: require("../../assets/South3.jpg"),
    text: "คั่วกลิ้งหมู",
    description: "เมนูอาหารใต้ที่หลายคนชื่นชอบ ด้วยรสชาติที่จัดจ้าน หอมกลิ่นน้ำพริกคั่วกลิ้งที่มีความเผ็ดร้อน ผัดรวมกับเนื้อหมูสับคั่วจนหมูแห้งกรอบและซึมซับเครื่องเทศถึงเนื้อใน โรยใบมะกรูดซอยหน่อย อร่อยแน่นอน เตรียมข้าวสวยร้อน ๆ ไว้ได้เลย",
  },
];

const South = ({ navigation }) => {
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

      <Text style={styles.title}>ภาคใต้</Text>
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

export default South;
