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
    image: require("../../assets/Central1.jpg"),
    text: "ต้มยำกุ้ง",
    description: "เป็นอาหารที่ขึ้นชื่อและสร้างชื่อเสียงให้ประเทศไทย และต้มยำกุ้งยังกลายเป็นเอกลักษณ์อย่างหนึ่งของประเทศไทย ที่เป็นที่นิยมของชาวต่างชาติ ต้มยำกุ้งมีรสชาติเปรี้ยว เผ็ด เค็มครบรส โดยต้มยำกุ้งมีทั้งน้ำข้นและน้ำใส",
  },
  {
    id: "2",
    image: require("../../assets/Central2.jpg"),
    text: "แกงมัสมั่น",
    description: "เป็นอีกหนึ่งเมนูที่ได้รับความนิยมจากชาวต่างชาติ เป็นอาหารที่ได้รับอิทธิพลมาจากอาหารมลายู ชาวไทยมุสลิมเรียกแกงชนิดนี้ว่า ซาละหมั่น แกงมัสมั่นแบบไทย ออกรสหวานในขณะที่ตำรับดั้งเดิมของชาวมุสลิมออกรสเค็มมัน เอกลักษณ์ที่สำคัญของแกงชนิดนี้คือหอมเครื่องเทศนาน",
  },
  {
    id: "3",
    image: require("../../assets/Central3.jpg"),
    text: "ผัดไทย",
    description: " ผัดไทยเป็นอาหารไทยที่เกิดขึ้นในสมัยจอมพล ป. พิบูลสงคราม เป็นนายกรัฐมนตรี ซึ่งอยู่ในช่วงสงครามโลกครั้งที่ 2 เป็นผลจากการรณรงค์ให้ประชาชนมานิยมรับประทานก๋วยเตี๋ยว เพื่อลดการบริโภคข้าว เนื่องจากในช่วงนั้นสภาวะเศรษฐกิจของประเทศตกต่ำ ข้าวมีราคาแพง ซึ่งในคนไทยและคนต่างชาติรู้จักกันเป็นอย่างดีก็คือ ผัดไทยกุ้งสด ได้รับอิทธิพลมาจากอาหารจีนแต่มี การทำอาหาร เติมแต่งรสชาติให้เป็นแบบฉบับของชาวไทย เน้นที่รสชาติที่ครบเครื่องมีทั้งเปรี้ยว เผ็ด เค็มและหวาน",
  },
];

const Central = ({ navigation }) => {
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

      <Text style={styles.title}>ภาคกลาง</Text>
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

export default Central;
