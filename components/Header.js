import React, { useState, useEffect } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Text,
  Animated,
  Modal,
  Pressable,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const Header = () => {
  const [scale] = useState(new Animated.Value(1)); // Initialize the scale value
  const [heartColor, setHeartColor] = useState("#fff"); // Track heart color (white by default)

  const handleHeartPress = () => {
    // Toggle the heart color between white and red
    setHeartColor(heartColor === "#fff" ? "#ff0000" : "#fff");

    // Start the bounce animation
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.2,
        duration: 100, // Scale up
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100, // Scale down
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.headerContainer}>
      <Image source={require("../assets/Rosthai.png")} style={styles.logo} />
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity onPress={handleHeartPress}></TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const PopularFood = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [opacity] = useState(new Animated.Value(1));
  const [modalVisible, setModalVisible] = useState(false);
  const [foodDetails, setFoodDetails] = useState(null);
  const [intervalId, setIntervalId] = useState(null); // Store interval ID

  const foodImages = [
    require("../assets/North1.jpg"),
    require("../assets/Central1.jpg"),
    require("../assets/South1.jpg"),
    require("../assets/Isan1.jpg"),
    require("../assets/Central3.jpg"),
  ];

  const foodData = [
    {
      name: "ขนมจีนน้ำเงี้ยว",
      description: "ขนมจีนน้ำเงี้ยวเป็นอาหารยอดนิยมจากภาคเหนือของประเทศไทย ที่มีรสชาติเปรี้ยวเผ็ดกลมกล่อมจากน้ำพริกเงี้ยวและสมุนไพรต่างๆ ผสมผสานกับขนมจีนเหนียวนุ่ม ทานคู่กับผักสดและเครื่องเคียงต่างๆ ถือเป็นหนึ่งในเมนูที่สะท้อนถึงความอร่อยและเอกลักษณ์ของอาหารเหนืออย่างแท้จริง",
      image: foodImages[0],
    },
    {
      name: "ต้มยำกุ้ง",
      description: "ต้มยำกุ้ง อาหารเลิศรสจากภาคกลางของไทย รสชาติเผ็ดเปรี้ยวหอมสมุนไพร ผสานความกลมกล่อมของกุ้งสดและน้ำซุปร้อนจัด",
      image: foodImages[1],
    },
    {
      name: "แกงไตปลา",
      description: "แกงไตปลาเป็นอาหารพื้นเมืองอันเลื่องชื่อของภาคใต้ ที่ผสมผสานรสเผ็ดร้อนจัดจ้านจากสมุนไพรไทยเข้ากับความเข้มข้นของไตปลาหมักอย่างลงตัว กลิ่นหอมเย้ายวนชวนลิ้มลอง เสิร์ฟพร้อมข้าวสวยร้อน ๆ หรือขนมจีน เพิ่มรสชาติแห่งวิถีถิ่นแดนใต้ได้อย่างสมบูรณ์แบบ",
      image: foodImages[2],
    },
    {
      name: "ส้มตำ",
      description: "ส้มตำ อาหารอีสานรสจัดจ้านที่เต็มไปด้วยเสน่ห์แห่งความแซ่บ เปรี้ยว หวาน เค็ม เผ็ดในคำเดียวตำรับพื้นบ้านที่สะท้อนวิถีชีวิตและวัฒนธรรมของชาวอีสาน ผ่านมะละกอกรอบคลุกเคล้ากับน้ำปลาร้าหอมกรุ่น จากถิ่นแดนดินสู่จานโปรดของคนไทยและทั่วโลก ด้วยรสชาติที่ไม่มีวันลืม",
      image: foodImages[3],
    },
    {
      name: "ผัดไทย",
      description: "ผัดไทย อาหารจานเด่นจาก ภาคกลางของไทย รสชาติกลมกล่อมระหว่างความเปรี้ยว หวาน และเค็ม เส้นเหนียวนุ่มคลุกเคล้ากับซอสรสเข้มข้น เพิ่มสัมผัสกรุบกรอบจากถั่วลิสงและความหอมจากใบกุยช่ายและมะนาว",
      image: foodImages[4],
    },
  ];

  const handleImagePress = (index) => {
    setFoodDetails(foodData[index]);
    setModalVisible(true);
    if (intervalId) {
      clearInterval(intervalId); // Stop the auto-sliding when modal is visible
    }
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    // Restart the interval for auto-sliding after closing the modal
    const newIntervalId = setInterval(() => {
      handleNext();
    }, 5000); // Auto-scroll every 5 seconds
    setIntervalId(newIntervalId); // Save the new interval ID
  };

  const handleNext = () => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % foodImages.length);
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    });
  };

  const handlePrev = () => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      setCurrentIndex(
        (prevIndex) => (prevIndex - 1 + foodImages.length) % foodImages.length
      );
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    setIntervalId(interval); // Store interval id when the component mounts

    return () => clearInterval(interval); // Cleanup interval when the component unmounts
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Popular Food</Text>
      <View style={styles.imageContainer}>
        <TouchableOpacity onPress={handlePrev} style={styles.arrowButton}>
          <Icon name="chevron-left" size={30} color="#fff" />
        </TouchableOpacity>
        <Animated.View style={{ opacity }}>
          <TouchableOpacity onPress={() => handleImagePress(currentIndex)}>
            <Image source={foodImages[currentIndex]} style={styles.image} />
          </TouchableOpacity>
        </Animated.View>
        <TouchableOpacity onPress={handleNext} style={styles.arrowButton}>
          <Icon name="chevron-right" size={30} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Modal for displaying food details */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {/* Image of the food */}
            <Image
              source={foodImages[currentIndex]}
              style={styles.modalImage}
            />
            <Text style={styles.modalTitle}>{foodDetails?.name}</Text>
            <Text style={styles.modalDescription}>
              {foodDetails?.description}
            </Text>
            <Pressable style={styles.closeButton} onPress={handleCloseModal}>
              <Text style={styles.closeButtonText}>close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  // Header (Logo)
  headerContainer: {
    flexDirection: "row",
    justifyContent: "center",  // Center the logo
    padding: 10,
    backgroundColor: "#b2422d",
  },
  logo: {
    width: 100, // Reduced size for better fit
    height: 75, // Reduced height for better fit
    marginTop: 40,
    borderRadius: 10,  // Rounded corners for logo
  },

  container: {
    marginTop: 10,
    alignItems: "center",
  },

  // Popular food section
  title: {
    fontSize: 25,  // Increased size for emphasis
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
    textAlign: "left",  // Align title to the left
    marginLeft: 20,  // Adjust margin to the left
    letterSpacing: 1,  // Slightly spaced out letters for elegance
  },
  imageContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // Adjust image positioning
    paddingHorizontal: 15, // Add some padding
  },
  image: {
    width: 320,  // Adjust width for a balanced fit
    height: 180,  // Adjust height for proportionate look
    borderRadius: 15,  // Rounded corners for images
    borderWidth: 1,  // Light border for definition
    borderColor: "#ddd",  // Soft border color
  },
    arrowButton: {
      padding: 15,  // เพิ่มพื้นที่เพื่อให้คลิกง่ายขึ้น
      backgroundColor: "transparent",  // พื้นหลังโปร่งใส
      alignItems: "center",  // จัดลูกศรให้อยู่กลาง
      justifyContent: "center",  // จัดลูกศรให้อยู่กลาง
    },
  
    arrowIcon: {
      color: "#000",  // สีลูกศร
      fontSize: 35,  // ขยายขนาดของลูกศร
    },

  appContainer: {
    backgroundColor: "#b2422d",
    borderRadius: 30,
    height: 430,
    flex: 1,
    paddingTop: 15, // Add padding to the top for some breathing space
  },

  // Modal styles
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)", // Darker background for focus
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15, // Rounded corners for a soft look
    width: 280, // Reduced width for more compact modal
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10, // Shadow effect for modal
  },
  modalTitle: {
    fontSize: 20,  // Slightly larger title for emphasis
    fontWeight: "bold",
    letterSpacing: 1, // Spaced out letters for style
    color: "#b2422d",  // Accent color
  },
  modalDescription: {
    marginTop: 10,
    textAlign: "center",
    paddingHorizontal: 10,  // Add some horizontal padding for text
    color: "#333", // Darker text for readability
    fontSize: 16, // Slightly larger text for comfort
  },
  modalImage: {
    width: 180, // Reduced size for a better fit
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,  // Add a soft border to the image
    borderColor: "#ddd", // Soft border color
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: "#b2422d",  // Accent color for the button
    padding: 12,
    borderRadius: 5,
    shadowColor: "#000",  // Shadow for depth
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,  // Shadow effect
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold", // Strong emphasis on button text
  },
});


export default function App() {
  return (
    <View style={styles.appContainer}>
      <Header />
      <PopularFood />
    </View>
  );
}