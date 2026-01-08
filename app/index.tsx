import { color } from "@/constants/themes";
import { useFonts } from "expo-font";
import { Link, SplashScreen } from "expo-router";
import { useEffect } from "react";
import { Image, Text, View } from "react-native";

export default function Index() {
  const [loaded, err] = useFonts({
    "Poppins": require("../assets/Poppins-Regular.ttf"),
    "Poppins-Semibold": require("../assets/Poppins-SemiBold.ttf"),
    "Poppins-Bold": require("../assets/Poppins-Bold.ttf"),
  });

  useEffect(() => {
    if (loaded || err) {
      SplashScreen.hideAsync();
    }
  }, [loaded, err]);

  if (!loaded && err) {
    return null;
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "flex-end",
        backgroundColor: color.yellow,
        gap: 10,
      }}
    >
      <Image source={require("../assets/images/delivery-illustrate.webp")} />
      <View
        style={{
          paddingHorizontal: 40,
          gap: 32,
        }}
      >
        <View>
          <Text
            style={{
              fontFamily: "Poppins-Semibold",
              fontSize: 40,
            }}
          >
            Pesanan Sudah Sampai Nih...
          </Text>
          <Text
            style={{
              fontFamily: "Poppins",
              textAlign: "center",
              opacity: 0.6
            }}
          >
            Ambil pesanan kamu tepat didepan rumah tanpa repot pergi keluar
            rumah. Rasakan sensasi melihat beragam makanan dalam genggaman
            tangan!
          </Text>
        </View>
        <Link
          href={"/dashboard"}
          style={{
            backgroundColor: color.red,
            color: color.yellow,
            fontFamily: "Poppins-Bold",
            fontSize: 20,
            textAlign: "center",
            borderRadius: 10,
            paddingVertical: 8,
          }}
        >
          Lanjutkan
        </Link>
      </View>
    </View>
  );
}
