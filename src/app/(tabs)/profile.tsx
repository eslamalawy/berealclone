import { BottomSheet, Button, Column, Text } from "@expo/ui";
import { useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import ColorPickerIOS from "../../components/color-picker.ios";

export default function Profile() {
  const [isPresented, setIsPresented] = useState(false);

  return (
    <View style={styles.container}>
      <Text>Profile Screen</Text>
      <Button label="Open sheet" onPress={() => setIsPresented(true)} />

      <BottomSheet
        isPresented={isPresented}
        onDismiss={() => setIsPresented(false)}
        showDragIndicator={false}
      >
        <Column spacing={12}>
          <Text textStyle={{ fontSize: 18, fontWeight: "700" }}>
            Sheet contents
          </Text>
          <Text>Drag down or tap the overlay to dismiss.</Text>
          <Button label="Close" onPress={() => setIsPresented(false)} />
        </Column>
      </BottomSheet>
      {Platform.OS === "ios" && <ColorPickerIOS />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
