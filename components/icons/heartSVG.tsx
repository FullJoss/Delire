import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

export function HeartSVG({ liked }: any) {
  const theme = useThemeColor();
  return (
    <View style={{ position: "relative", width: 28, height: 28 }}>
      {liked && (
        <Ionicons
          name={"heart-sharp"}
          size={28}
          selectionColor={theme.grayBackground}
          color={theme.heart}
          style={{ position: "absolute" }}
        />
      )}
      <Ionicons
        name={"heart-outline"}
        size={28}
        selectionColor={theme.grayBackground}
        color={theme.grayWhite}
        style={{ position: "absolute" }}
      />
    </View>
  );
}
