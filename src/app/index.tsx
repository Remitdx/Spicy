import { GradientBackground } from "@/components/GradientBackground";
import { ThemedText } from "@/components/ThemedText";
import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <GradientBackground>
      <View style={styles.container}>
        <Link href="/homeTown">
          <ThemedText variant="startT" color="primary">
            Press here to play
          </ThemedText>
        </Link>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
