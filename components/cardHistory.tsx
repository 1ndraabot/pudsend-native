import { color } from "@/constants/themes";
import { Text, View } from "react-native";

type Props = {
  title: string;
  deskripsi: string;
};

const HistoryCard = ({ title, deskripsi }: Props) => {
  return (
    <View
    style={{
        paddingHorizontal: 8,
        paddingVertical: 12
    }}
    >
      <Text
        style={{
          fontFamily: "Poppins-Semibold",
          fontSize: 14,
          color: color.black,
        }}
      >
        {title}
      </Text>
      <Text
        numberOfLines={2}
        ellipsizeMode="tail"
        style={{
          fontFamily: "Poppins",
          fontSize: 12,
          opacity: 0.6,
          color: color.black,
        }}
      >
        {deskripsi}
      </Text>
    </View>
  );
};

export default HistoryCard;
