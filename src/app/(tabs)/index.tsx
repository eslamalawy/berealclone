import { Link, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.helloWorldTitle}>Hello world</Text>
      <TextInput placeholder="email" />
      <ActivityIndicator size={"large"} />
      <Link href={"/about"}> Go to About Screen </Link>
      <Button
        title="Navigate"
        onPress={() => {
          router.push("/about");
        }}
      />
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
