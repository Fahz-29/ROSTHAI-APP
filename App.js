import "react-native-gesture-handler";
import { StyleSheet } from "react-native";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./components/Home"; // Your Home component
import About from "./components/About"; // Your Home component
import CategoryMenu from "./components/category/CategoryMenu";
import North from "./components/category/North";
import Central from "./components/category/Central";
import South from "./components/category/South";
import Isan from "./components/category/Isan";
import Recipe from "./components/recipes/Recipe";
import North1 from "./components/recipes/North1";
import North2 from "./components/recipes/North2";
import North3 from "./components/recipes/North3";
import Central1 from "./components/recipes/Central1";
import Central2 from "./components/recipes/Central2";
import Central3 from "./components/recipes/Central3";
import South1 from "./components/recipes/South1";
import South2 from "./components/recipes/South2";
import South3 from "./components/recipes/South3";
import Isan1 from "./components/recipes/Isan1";
import Isan2 from "./components/recipes/Isan2";
import Isan3 from "./components/recipes/Isan3";
import RecipeMenu from "./components/recipes/RecipeMenu";
import TabNavigator from "./components/TabNavigator"; // Import the TabNavigator file

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Tabs">
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Tabs"
          component={TabNavigator}
          options={{
            headerShown: false,
            cardStyle: { backgroundColor: "#fef0e1" },
          }}
        />
        <Stack.Screen name="CategoryMenu" component={CategoryMenu} />
        <Stack.Screen
          name="North"
          component={North}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Central"
          component={Central}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="South"
          component={South}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Isan"
          component={Isan}
          options={{ headerShown: false }}
        />

        <Stack.Screen name="Recipe" component={Recipe} />
        <Stack.Screen
          name="North1"
          component={North1}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="North2"
          component={North2}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="North3"
          component={North3}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Central1"
          component={Central1}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Central2"
          component={Central2}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Central3"
          component={Central3}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="South1"
          component={South1}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="South2"
          component={South2}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="South3"
          component={South3}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Isan1"
          component={Isan1}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Isan2"
          component={Isan2}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Isan3"
          component={Isan3}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="RecipeMenu"
          component={RecipeMenu}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="About"
          component={About}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fef0e1" },
});
