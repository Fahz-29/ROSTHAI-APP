import React from "react";
import {
  View,
  Image,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView, // Keep ScrollView for vertical scrolling
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";

const recipeData = [
  {
    id: "1",
    image: require("../../assets/North1.jpg"),
    text: "ขนมจีนน้ำเงี้ยว",
    screen: "North1",
  },
  {
    id: "2",
    image: require("../../assets/North2.jpg"),
    text: "ลาบเหนือ",
    screen: "North2",
  },
  {
    id: "3",
    image: require("../../assets/North3.jpg"),
    text: "แกงฮังเล",
    screen: "North3",
  },
  {
    id: "4",
    image: require("../../assets/Central1.jpg"),
    text: "ต้มยำกุ้ง",
    screen: "Central1",
  },
  {
    id: "5",
    image: require("../../assets/Central2.jpg"),
    text: "แกงมัสมั่น",
    screen: "Central2",
  },
  {
    id: "6",
    image: require("../../assets/Central3.jpg"),
    text: "ผัดไทย",
    screen: "Central3",
  },
  {
    id: "7",
    image: require("../../assets/South1.jpg"),
    text: "แกงไตปลา",
    screen: "South1",
  },
  {
    id: "8",
    image: require("../../assets/South2.jpg"),
    text: "ใบเหลียงผัดไข่",
    screen: "South2",
  },
  {
    id: "9",
    image: require("../../assets/South3.jpg"),
    text: "คั่วกลิ้งหมู",
    screen: "South3",
  },
  {
    id: "10",
    image: require("../../assets/Isan1.jpg"),
    text: "ส้มตำ",
    screen: "Isan1",
  },
  {
    id: "11",
    image: require("../../assets/Isan2.jpg"),
    text: "ลาบ",
    screen: "Isan2",
  },
  {
    id: "12",
    image: require("../../assets/Isan3.jpg"),
    text: "ไส้กรอกอีสาน",
    screen: "Isan3",
  },
];

const RecipeMenu = () => {
  const navigation = useNavigation();

  const handlePress = (item) => {
    navigation.navigate(item.screen);
  };

  const handleBackPress = () => {
    navigation.goBack(); // ใช้สำหรับกลับไปยังหน้าก่อนหน้า
  };

  const renderRow = ({ item }) => (
    <TouchableOpacity
      onPress={() => handlePress(item)}
      style={styles.imageContainer}
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.imageText}>{item.text}</Text>
    </TouchableOpacity>
  );

  const renderSectionHeader = (title) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
  
  const chunkedData = [
    recipeData.slice(0, 3),  // ภาคเหนือ
    recipeData.slice(3, 6),  // ภาคกลาง
    recipeData.slice(6, 9),  // ภาคใต้
    recipeData.slice(9, 12), // ภาคอีสาน
  ];
  
  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Icon name="chevron-left" size={25} color="#b2422d" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
  
      <Text style={styles.title}>Recipes</Text>
  
      {chunkedData.map((rowData, index) => (
        <View key={index} style={styles.row}>
          {/* เปลี่ยนหัวข้อแถวเป็นชื่อภาค */}
          {renderSectionHeader(
            index === 0
              ? "ภาคเหนือ"
              : index === 1
              ? "ภาคกลาง"
              : index === 2
              ? "ภาคใต้"
              : "ภาคอีสาน"
          )}
          <FlatList
            horizontal
            data={rowData}
            keyExtractor={(item) => item.id}
            renderItem={renderRow}
            contentContainerStyle={styles.rowContent}
          />
        </View>
      ))}
    </ScrollView>
  );  
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fef0e1",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#b2422d",
    marginBottom: 50,
    marginTop: 100,
    marginLeft: 20,
  },
  row: {
    marginBottom: 20,
  },
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#b2422d",
    paddingLeft: 5,
    marginLeft: 20,
  },
  rowContent: {
    paddingHorizontal: 5,
  },
  imageContainer: {
    alignItems: "center",
    marginHorizontal: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    overflow: "hidden",
    width: 150,
    height: 120,
  },
  image: {
    width: "100%",
    height: "70%",
    borderRadius: 8,
  },
  imageText: {
    marginTop: 5,
    color: "#000",
    fontSize: 14,
    textAlign: "center",
  },

  backButton: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: 50, // เพิ่มระยะห่างจากด้านบน
    left: 15, // เพิ่มระยะห่างจากด้านซ้าย
    zIndex: 1, // ทำให้ปุ่มอยู่บนสุด
  },
  backText: {
    fontSize: 18,
    marginLeft: 10,
    color: "#b2422d",
    fontWeight: "bold",
  },
});

export default RecipeMenu;
