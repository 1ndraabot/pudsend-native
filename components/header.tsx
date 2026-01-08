import { Text, View } from "react-native";


type Props = {
    title: string
}

const Header = ({ title = 'Pudsend' }: Props)=> {
    return(
        <View>
            <Text
            style={{
                fontFamily: 'Poppins-Bold',
                fontSize: 24,
                textAlign: 'center'
            }}
            >{title}</Text>
        </View>
    );
}

export default Header;