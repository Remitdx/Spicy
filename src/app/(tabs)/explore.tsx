import { ThemedText } from "@/components/ThemedText";
import { ExplorationsList } from "@/features/Explorations/Explorations";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ThemedText variant="pennyT" color="ternary">
        Explore
      </ThemedText>
      <ExplorationsList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
});
