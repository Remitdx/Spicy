import { Colors } from "@/constants/Colors";
import { useColorScheme } from "react-native";

type Theme = "light" | "dark";
export function useThemeColors() {
  const theme = useColorScheme() ?? "light";
  return Colors[theme as Theme];
}
