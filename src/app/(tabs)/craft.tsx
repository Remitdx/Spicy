import { ThemedText } from "@/components/ThemedText";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CraftScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ThemedText variant="pennyT" color="ternary">
        Craft
      </ThemedText>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});
