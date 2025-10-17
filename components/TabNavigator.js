import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, View, SafeAreaView } from 'react-native';
import Home from '../components/Home'; 
import FoodCulture from '../components/FoodCulture';
import RestaurantMap from '../components/RestaurantMap';
import About from '../components/About'; 

const Tabs = createBottomTabNavigator(); 

const TabNavigator = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fef0e1' }}> 
      <Tabs.Navigator
        screenOptions={{
          tabBarStyle: { 
            backgroundColor: '#b2422d', 
            height: 70, 
            paddingTop: 10,  // ขยับไอคอนลง
          },          
          tabBarLabelStyle: { 
            fontSize: 12, 
            marginBottom: 5, 
            marginTop: 8,
            color: 'white' 
          },
          headerStyle: {
            backgroundColor: '#fef0e1', 
          },
          headerTintColor: '#b2422d',
        }}
      >
        <Tabs.Screen
          name="Home"
          component={Home}
          options={{
            tabBarIcon: () => (
              <View style={{ alignItems: 'center' }}>
                <Image source={require('../assets/Home.png')} style={{ width: 35, height: 35 }} />
              </View>
            ),
            headerShown: false, 
          }}
        />
        <Tabs.Screen
          name="Food Culture"
          component={FoodCulture}
          options={{
            tabBarIcon: () => (
              <View style={{ alignItems: 'center' }}>
                <Image source={require('../assets/Food.png')} style={{ width: 35, height: 35 }} />
              </View>
            ),
            headerShown: false, 
          }}
        />
        <Tabs.Screen
          name="Restaurant Map"
          component={RestaurantMap}
          options={{
            tabBarIcon: () => (
              <View style={{ alignItems: 'center' }}>
                <Image source={require('../assets/Location.png')} style={{ width: 35, height: 35 }} />
              </View>
            ),
            headerShown: false, 
          }}
        />
        <Tabs.Screen
          name="About"
          component={About}
          options={{
            tabBarIcon: () => (
              <View style={{ alignItems: 'center' }}>
                <Image source={require('../assets/Setting.png')} style={{ width: 35, height: 35 }} />
              </View>
            ),
            headerShown: false, 
          }}
        />
      </Tabs.Navigator>
    </SafeAreaView>
  );
};

export default TabNavigator;
