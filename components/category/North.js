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
    image: require("../../assets/North1.jpg"),
    text: "ขนมจีนน้ำเงี้ยว",
    description:
      "แม้ขนมจีนจะเป็นอาหารที่กินกันแพร่หลายทั่วไทย หากแต่ละภาคก็มีขนมจีนจานเด่นของตัวเอง (ทำความรู้จัก “ขนมจีน” เส้นหนึบพลิกแพลงง่ายแสนอร่อยจากเหนือจรดใต้) และที่ภาคเหนือย่อมเป็นอย่างอื่นใดไปไม่ได้นอกจากขนมจีนน้ำเงี้ยว ซึ่งรับเอามาจากวัฒนธรรมไทใหญ่ น้ำเงี้ยวปรุงด้วยน้ำซุปกระดูกหมูใส่มะเขือเทศและถั่วเน่า บ้างก็ใส่ทั้งซี่โครงหมู หมูสับ และเลือด ส่วนประกอบยอดนิยมที่ขาดไม่ได้คือดอกงิ้ว คนเหนือมักกินขนมจีนกับผักอย่างถั่วงอก ผักดอง กะหล่ำปลี ถั่วฝักยาวหั่นฝอย และยังนิยมกินเคียงกับแคบหมูเพื่อเพิ่มรสสัมผัส ร้านขนมจีนเมืองเหนือจะขาดขนมจีนน้ำเงี้ยวไปแทบไม่ได้เลย",
  },
  {
    id: "2",
    image: require("../../assets/North2.jpg"),
    text: "ลาบเหนือ",
    description: "ลาบทางเหนือจะแตกต่างจากของทางอีสานทั้งรสชาติและเครื่องปรุง เอกลักษณ์ของลาบเหนือหรือลาบเมืองคือใช้เครื่องเทศท้องถิ่นอย่างข่า มะแขว่น ฯลฯ ในการทำพริกลาบเพื่อลดกลิ่นคาวของเนื้อสัตว์และยังช่วยชูความหอมได้เป็นอย่างดีอีกด้วย นอกจากนี้ลาบเหนือยังนำไปคั่วแล้วเติมเลือดเพื่อเพิ่มรสชาติให้เข้มข้นและนัวยิ่งขึ้น รับประทานคู่กับผักสดพื้นเมืองนานาชนิด และโรยหอมเจียวกระเทียมเจียว เป็นอีกอาหารเหนือจานเด็ดโดยเฉพาะที่เชียงใหม่ ซึ่งอุดมไปด้วยร้านลาบและร้านอาหารพื้นเมืองเหนือ",
  },
  {
    id: "3",
    image: require("../../assets/North3.jpg"),
    text: "แกงฮังเล",
    description: "แกงฮังเล หรือแกงฮินเล มีต้นกำเนิดจากประเทศเมียนมาร์ ซึ่งในโซนภาคเหนือหลายจังหวัดของไทยนั้นมีพรมแดนติดกัน จึงเป็นอาหารที่แพร่หลายและได้รับความนิยมในภาคเหนือ มีวัตถุดิบที่ขาดไม่ได้คือผงฮินเล หรือผงเครื่องเทศมัสล่า ใส่ขิง น้ำมะขามเปียก กระเทียมดอง ถั่วลิสง น้ำตาลอ้อย กะปิหยาบ เครื่องแกง ฯลฯ ซึ่งจะแตกจากแกงฮังเลตำรับเชียงแสน แกงฮังเลมักใส่สันคอหมูเนื้อดีและเนื้อหมูสามชั้น จุดเด่นของแกงนี้คือมิติรสชาติที่ซับซ้อน รสชาติออกเปรี้ยว เค็ม และเผ็ดเล็กน้อย น้ำขลุกขลิก หากบาล๊านซ์รสได้ดีก็จะอร่อยล้ำ",
  },
];

const North = ({ navigation }) => {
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

      <Text style={styles.title}>ภาคเหนือ</Text>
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
    marginRight: 300,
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
    marginBottom: 50,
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

export default North;
