import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const categories = [
  { name: "ภาคเหนือ", screen: "North" },
  { name: "ภาคกลาง", screen: "Central" },
  { name: "ภาคใต้", screen: "South" },
  { name: "ภาคอีสาน", screen: "Isan" },
];

const CategoryMenu = ({ title = "Category Menu" }) => {
  const navigation = useNavigation();

  const handlePress = (screen) => {
    navigation.navigate(screen); // เชื่อมโยงไปยังหน้าที่กำหนดในแต่ละ category
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.categoriesContainer}>
        {categories.map((category, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handlePress(category.screen)} // ส่งชื่อหน้าที่จะแสดง
            style={styles.touchable}
          >
            <Text style={styles.category}>{category.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#b2422d",
    marginRight: 220,
  },
  categoriesContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  touchable: {
    marginHorizontal: 5,
    marginBottom: 10,
  },
  category: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
    textAlign: "center",
    margin: 5,
    fontSize: 16,
  },
});

export default CategoryMenu;
