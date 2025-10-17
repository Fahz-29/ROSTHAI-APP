import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function RestaurantMapScreen() {
  // ข้อมูลตำแหน่งร้านอาหารแบบ Static
  const restaurants = [
    {
      id: 1,
      name: 'Ginprik-กินพริก',
      latitude: 13.7463,
      longitude: 100.5396,
    },
    {
      id: 2,
      name: 'RARK (ราก)',
      latitude: 13.7365,
      longitude: 100.5312,
    },
    {
      id: 3,
      name: 'อรรถรสสุขุมวิท 39',
      latitude: 13.7302,
      longitude: 100.5698,
    },
    {
      id: 4,
      name: 'Chim by Siam Wisdom',
      latitude: 13.7321,
      longitude: 100.5654,
    },
    {
      id: 5,
      name: 'Supanniga Eating Room สาขาท่าเตียน',
      latitude: 13.7465,
      longitude: 100.4928,
    },
    {
      id: 6,
      name: 'RAKA - ระกาหาดใหญ่',
      latitude: 7.0083,
      longitude: 100.4743,
    },
    {
      id: 7,
      name: 'ข้าวต้มแห้ง โกเบ๊นซ์',
      latitude: 7.8804,
      longitude: 98.3923,
    },
    {
      id: 8,
      name: 'ยุ้งข้าวหอม',
      latitude: 13.7460,
      longitude: 100.5345,
    },
    {
      id: 9,
      name: 'เฮือนใจ๋ยอง',
      latitude: 18.7690,
      longitude: 99.0525,
    },
    {
      id: 10,
      name: 'ดำรงค์ ไส้อั่ว หมูทอด น้ำพริกหนุ่ม',
      latitude: 18.7877,
      longitude: 98.9931,
    },
    {
      id: 11,
      name: 'ครัววันดี ลำพูน',
      latitude: 18.5743,
      longitude: 99.0087,
    },
    {
      id: 12,
      name: 'เปลือกไม้งาม สาขา อำนาจเจริญ',
      latitude: 15.8570,
      longitude: 104.6250,
    },
    {
      id: 13,
      name: 'เตาถ่านโคขุนโพนยางคำ ธาตุนาเวง',
      latitude: 17.1860,
      longitude: 104.1370,
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 13.7365, // ละติจูดเริ่มต้น (กลางร้านอาหารทั้งหมด)
          longitude: 100.5396, // ลองจิจูดเริ่มต้น (กลางร้านอาหารทั้งหมด)
          latitudeDelta: 0.05, // ขนาดของพื้นที่ที่แสดงบนแผนที่
          longitudeDelta: 0.05,
        }}
      >
        {restaurants.map((restaurant) => (
          <Marker
            key={restaurant.id}
            coordinate={{
              latitude: restaurant.latitude,
              longitude: restaurant.longitude,
            }}
            title={restaurant.name}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});