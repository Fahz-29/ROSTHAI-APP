import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import Header from "./Header";
import RecomRestaurants from "./RecomRestaurants";
import CategoryMenu from "./category/CategoryMenu";
import Recipe from "./recipes/Recipe";

const Home = () => {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Header />
        <RecomRestaurants />
        <CategoryMenu />
        <Recipe />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fef0e1" },
});

export default Home;
