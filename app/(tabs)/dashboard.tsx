import ColoumnProduct from "@/components/coloumProduct";
import Header from "@/components/header";
import RowProduct from "@/components/rowProductBuy";
import { color } from "@/constants/themes";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Dashboard = () => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: color.white,
        gap: 10
      }}
    >
      <Header />
      <View
        style={{
          gap: 40,
        }}
      >
        <View
          style={{
            gap: 14,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontFamily: "Poppins-Bold",
                fontSize: 24,
              }}
            >
              Best Seller`s
            </Text>
            <Link
              href={"/"}
              style={{
                opacity: 0.6,
                fontSize: 16,
                fontFamily: "Poppins",
              }}
            >
              See All
            </Link>
          </View>
          <View
            style={{
              gap: 24,
            }}
          >
            <RowProduct
              nama="Tahu Genjot"
              harga={20000}
              image={require("../../assets/images/tahu-genjot.webp")}
            />
            <RowProduct
              nama="Pisang Koclok"
              harga={15000}
              image={require("../../assets/images/pisang-koclok.webp")}
            />
            <RowProduct
              nama="Jus Kecubung"
              harga={10000}
              image={require("../../assets/images/jus-kecubung.webp")}
            />
          </View>
        </View>
        <View
          style={{
            gap: 14,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontFamily: "Poppins-Bold",
                fontSize: 24,
              }}
            >
              All Category’s
            </Text>
            <Link
              href={"/"}
              style={{
                opacity: 0.6,
                fontSize: 16,
                fontFamily: "Poppins",
              }}
            >
              See All
            </Link>
          </View>
          <View
            style={{
              gap: 24,
            }}
          >
            <ColoumnProduct
              image={require("../../assets/images/poppeye-soup.webp")}
              nama="Poppeye Soup"
              deskripsi="Sop bayam adalah salah satu hidangan yang paling memanjakan mata di atas meja makan. Kontras warna antara hijau emerald dari daun bayam, kuning cerah dari jagung manis, dan oranye terang dari irisan wortel menciptakan estetika alami yang menggugah selera. Secara tekstur, Anda mendapatkan perpaduan antara kelembutan daun yang lumer di mulut dengan letupan renyah dari butiran jagung manis."
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Dashboard;
