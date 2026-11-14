import { Link } from "expo-router";
import { View } from "react-native";
import { Divider, Text } from "react-native-paper";

export default function Index() {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Link href={"/game-reflexes"}>
                <Text>Gioco aritmetica</Text>
            </Link>
            <Divider style={{ margin: 10 }} />
            <Link href={"/ASCII"}>
                <Text>ASCII</Text>
            </Link>
            <Divider style={{ margin: 10 }} />
            <Link href={"/Base64"}>
                <Text>Base64</Text>
            </Link>
            <Divider style={{ margin: 10 }} />
            <Link href={"/Base64ASCII"}>
                <Text>Base64 e ASCII</Text>
            </Link>
            <Divider style={{ margin: 10 }} />
            <Link href={"/BinaryDecimal"}>
                <Text>Binario a decimale</Text>
            </Link>
            <Divider style={{ margin: 10 }} />
            <Link href={"/DecimalBinary"}>
                <Text>Decimale a binario</Text>
            </Link>
        </View>
    );
}
