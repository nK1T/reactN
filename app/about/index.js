import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";

export default function About() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Us</Text>
      <Text style={styles.text}>
        This app is built using Expo and React Native
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/contact")}
      >
        <Text style={styles.buttonText}>Go to Contact</Text>
      </TouchableOpacity>
    </View>
  );
}
