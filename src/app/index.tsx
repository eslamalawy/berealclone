import { Link } from "expo-router";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.helloWorldTitle}>Hello world</Text>
      <TextInput placeholder="email" />
      <ActivityIndicator size={"large"} />
      <Link href={"/about"}> Go to About Screen </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  helloWorldTitle: {
    color: "red",
  },
});
