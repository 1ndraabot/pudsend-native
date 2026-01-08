import { color } from "@/constants/themes";
import { Ionicons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";

type Props = {
    nama: string,
    harga: number,
    image: any,
    onPress?: () => void
};

const RowProduct = ({ nama, harga, image, onPress }: Props) => {
  return (
    <View
      style={{
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: color.white,
        borderRadius: 100,
        paddingRight: 24,
        elevation: 4,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
        }}
      >
        <Image
          source={image}
          style={{
            width: 60,
            height: 60,
            borderRadius: 100,
          }}
        />
        <View>
          <Text
            style={{
              fontFamily: "Poppins-Semibold",
              fontSize: 16,
              color: color.black,
            }}
          >
            {nama}
          </Text>
          <Text
            style={{
              fontFamily: "Poppins",
              fontSize: 14,
              color: color.black,
            }}
          >
            Rp. {harga}
          </Text>
        </View>
      </View>
      <Ionicons name="cart" size={28} />
    </View>
  );
};

export default RowProduct;
