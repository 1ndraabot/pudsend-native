import HistoryCard from "@/components/cardHistory";
import Header from "@/components/header";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const History = ()=> {
    return(
        <SafeAreaView>
            <Header title="History" />
            <View>
                <HistoryCard 
                title="Selamat! Kamu berhasil Top Up sebesar Rp. 50.000!"
                deskripsi="Yeay, pengisian saldo kamu sebesar Rp 50.000 berhasil masuk ke akunkamu! Sekarang, lakukan transaksi kamu selanjutnya untuk dapat menikmati layanan kami"
                />
            </View>
        </SafeAreaView>
    );
}

export default History;