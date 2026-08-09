import { useThemeColors } from "@/hooks/useThemeColors";
import { LinearGradient } from "expo-linear-gradient";
import { PropsWithChildren } from "react";
import { StyleSheet } from "react-native";

export function GradientBackground(props: PropsWithChildren) {
  const colors = useThemeColors();

  return (
    <LinearGradient
      colors={[colors.primary, colors.ternary, colors.secondary]}
      style={styles.container}
    >
      {props.children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
