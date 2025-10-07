import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";

export default function Contact() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>
      <Text style={styles.subtitle}>Contact for feedback or any support</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Email: ankit@gamil.com</Text>
        <Text style={styles.infoText}>Phone: +91 9354215853</Text>
        <Text style={styles.infoText}>Location: Delhi, India</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/about")}
      >
        <Text style={styles.buttonText}>Go to About</Text>
      </TouchableOpacity>
    </View>
  );
}
