import React from "react";
import { View, Image, FlatList, Text, StyleSheet, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native";  // ใช้ useNavigation

const recipeData = [
  { id: "1", image: require("../../assets/North1.jpg"), text: "ขนมจีนน้ำเงี้ยว", screen: "North1" },
  { id: "2", image: require("../../assets/North2.jpg"), text: "ลาบเหนือ", screen: "North2" },
  { id: "3", image: require("../../assets/North3.jpg"), text: "แกงฮังเล", screen: "North3" },
];

const Recipe = () => {
  const navigation = useNavigation();  // ใช้ useNavigation เพื่อเข้าถึง navigation

  const handlePress = (item) => {
    navigation.navigate(item.screen); // นำทางไปยังหน้าที่กำหนดในแต่ละ recipe
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recipes</Text>
        <TouchableOpacity onPress={() => navigation.navigate('RecipeMenu')}>
          <Icon name="chevron-right" size={20} color="#b2422d" />
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal
        data={recipeData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item)} style={styles.imageContainer}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.imageText}>{item.text}</Text>
          </TouchableOpacity>
        )}
      />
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
    marginBottom: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#b2422d",
  },
  imageContainer: {
    alignItems: "center",
    margin: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 5,
    overflow: "hidden",
  },
  image: {
    width: 100,
    height: 50,
    borderRadius: 8,
  },
  imageText: {
    marginTop: 5,
    color: "#000",
    fontSize: 16,
  },
});

export default Recipe;
