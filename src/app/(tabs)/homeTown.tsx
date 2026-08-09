import { GradientBackground } from "@/components/GradientBackground";
import { ThemedText } from "@/components/ThemedText";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeTownScreen() {
  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <ThemedText variant="pennyT" color="ternary">
          Home Town
        </ThemedText>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});
