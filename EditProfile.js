import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';

const EditProfile = () => {
  const navigation = useNavigation();
  const [profileImage, setProfileImage] = useState("https://via.placeholder.com/100");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ฟังก์ชันเลือกภาพจากแกลเลอรี
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setProfileImage(uri);
      await AsyncStorage.setItem('profileImage', uri);  // บันทึก URI ของภาพใน AsyncStorage
    } else {
      Alert.alert("Cancelled", "You didn't select any image.");
    }
  };

  // โหลดข้อมูลโปรไฟล์จาก AsyncStorage เมื่อเริ่มต้น
  useEffect(() => {
    const loadProfileData = async () => {
      const savedImage = await AsyncStorage.getItem('profileImage');
      const savedEmail = await AsyncStorage.getItem('email');
      const savedPassword = await AsyncStorage.getItem('password');
      
      if (savedImage) setProfileImage(savedImage);
      if (savedEmail) setEmail(savedEmail);
      if (savedPassword) setPassword(savedPassword);
    };

    loadProfileData();
  }, []);

  // ฟังก์ชันสำหรับการแก้ไขอีเมล
  const handleEditEmail = async () => {
    const newEmail = prompt("Enter new email:", email);
    if (newEmail) {
      setEmail(newEmail);
      await AsyncStorage.setItem('email', newEmail);
      Alert.alert("Success", "Email updated successfully!");
    }
  };

  // ฟังก์ชันสำหรับการแก้ไขรหัสผ่าน
  const handleEditPassword = async () => {
    const newPassword = prompt("Enter new password:", password);
    if (newPassword) {
      setPassword(newPassword);
      await AsyncStorage.setItem('password', newPassword);
      Alert.alert("Success", "Password updated successfully!");
    }
  };

  return (
    <View style={styles.container}>
      {/* แสดงคำว่า Back กับลูกศร */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <AntDesign name="arrowleft" size={24} color="#A63D2E" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Edit Profile</Text>

      {/* ส่วนโปรไฟล์ */}
      <View style={styles.profileContainer}>
        <TouchableOpacity onPress={pickImage} style={styles.imageWrapper}>
          <Image source={{ uri: profileImage }} style={styles.profileImage} />
          <View style={styles.editIcon}>
            <AntDesign size={18} color="white" name="edit" />
          </View>
        </TouchableOpacity>
        <Text style={styles.profileText}>Tap to change photo</Text>
      </View>

      {/* รายการข้อมูลโปรไฟล์ */}
      <View style={styles.card}>
        <ProfileItem label="EMAIL" onPress={handleEditEmail} />
        <ProfileItem label="PASSWORD" onPress={handleEditPassword} />
      </View>
    </View>
  );
};

// เพิ่มตัวเลือกเพื่อซ่อน header
EditProfile.navigationOptions = {
  headerShown: false,
};

const ProfileItem = ({ label, onPress }) => {
  return (
    <TouchableOpacity style={styles.profileItem} onPress={onPress}>
      <Text style={styles.profileLabel}>{label}</Text>
      <AntDesign size={18} color="#A63D2E" name="right" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEECE2",
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 60 : 60, // ปรับ padding สำหรับ iOS
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  backText: {
    marginLeft: 5,
    color: "#A63D2E",
    fontSize: 16,
    fontWeight: "bold",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  profileContainer: {
    alignItems: "center",
    backgroundColor: "#FED7C3",
    padding: 20,
    borderRadius: 10,
    marginBottom: 24,
  },
  imageWrapper: {
    position: "relative",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#A63D2E",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#A63D2E",
    padding: 6,
    borderRadius: 20,
  },
  profileText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "500",
    color: "#A63D2E",
  },
  card: {
    marginTop: 16,
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  profileItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#DDD",
  },
  profileLabel: {
    fontSize: 16,
    color: "#333",
    fontWeight: "bold",
  },
});

export default EditProfile;
