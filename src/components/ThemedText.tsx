import { Colors } from "@/constants/Colors";
import { useThemeColors } from "@/hooks/useThemeColors";
import { StyleSheet, Text, TextProps } from "react-native";

const styles = StyleSheet.create({
  pennyT: {
    fontFamily: "HennyPenny-Regular",
    fontSize: 32,
  },
  pennyP: {
    fontFamily: "HennyPenny-Regular",
    fontSize: 24,
  },
  startT: {
    fontFamily: "PressStart2P-Regular",
    fontSize: 16,
  },
  startP: {
    fontFamily: "PressStart2P-Regular",
    fontSize: 12,
  },
});

type Props = TextProps & {
  variant?: keyof typeof styles;
  color?: keyof (typeof Colors)["light"];
};

export function ThemedText({ variant, color, ...rest }: Props) {
  const colors = useThemeColors();

  return (
    <Text
      style={[
        styles[variant ?? "pennyP"],
        { color: colors[color ?? "primary"] },
      ]}
      {...rest}
    />
  );
}
