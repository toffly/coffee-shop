import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";

export default function Index() {
  const swiperRef = useRef(null);
  const [ActiveIndex, setActiveIndex] = useState(0);

  return (
    <ImageBackground
      source={require("../../assets/bgImage.png")}
      resizeMode="cover"
      style={styles.container}
    >
      <SafeAreaView style={styles.swiperContainer}>
        <Swiper
          ref={swiperRef}
          loop={false}
          activeDot={
            <View
              style={{
                backgroundColor: "#00512C",
                width: 32,
                height: 8,
                borderRadius: 4,
                marginLeft: 3,
                marginRight: 3,
                marginTop: 3,
                marginBottom: 3,
              }}
            />
          }
          onIndexChanged={(index) => setActiveIndex(index)}
        >
          <View style={styles.swiperContainer}>
            <Image source={require("../../assets/4706513 copy 2 1.png")} />
            <Text
              style={{
                fontSize: 24,
                fontWeight: 600,
                color: "#ffffff",
                textAlign: "center",
                width: 200,
              }}
            >
              Coffee so good, your taste buds will love it
            </Text>
          </View>
          <Image source={require("../../assets/4706513 copy 2 1.png")} />
          <Image source={require("../../assets/4706513 copy 2 1.png")} />
        </Swiper>
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/home")}
          style={styles.gsButton}
        >
          <Text style={styles.textButton}>Get Started</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D7A870",
  },
  swiperContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  gsButton: {
    backgroundColor: "#00512C",
    marginBottom: 20,
    borderRadius: 100,
  },
  textButton: {
    width: 200,
    fontSize: 18,
    padding: 12,
    color: "#ffffff",
    fontWeight: 600,
    textAlign: "center",
  },
});
