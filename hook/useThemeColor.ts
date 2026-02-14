import { Colors } from "@/constants/colors";
import { useColorScheme } from "react-native";

export default function useThemeColor() {
  const theme = useColorScheme() ?? "light";
  return Colors[theme];
}
