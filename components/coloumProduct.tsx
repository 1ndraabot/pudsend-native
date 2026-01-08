import { color } from "@/constants/themes";
import { Image, Text, View } from "react-native";

type Props = {
  nama: string;
  deskripsi: string;
  image: any;
};

const ColoumnProduct = ({ nama, deskripsi, image }: Props) => {
  return (
    <View
      style={{
        gap: 16,
        padding: 20,
        backgroundColor: color.white,
        borderRadius: 20,
        elevation: 5,
      }}
    >
      <Image
        source={image}
        style={{
          width: "100%",
          height: 188,
          borderRadius: 20,
        }}
      />
      <View>
        <Text
          style={{
            fontFamily: "Poppins-Semibold",
            fontSize: 24,
          }}
        >
          {nama}
        </Text>
        <Text
          numberOfLines={3}
          ellipsizeMode="tail"
          style={{
            fontFamily: "Poppins",
            fontSize: 12,
            color: color.black,
            textAlign: "justify",
            lineHeight: 18,
          }}
        >
          {deskripsi}
        </Text>
      </View>
    </View>
  );
};

export default ColoumnProduct;
