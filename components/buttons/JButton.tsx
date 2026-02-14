import { Colors } from "@/constants/colors";
import useThemeColor from "@/hook/useThemeColor";
import { Pressable, PressableProps, StyleSheet, ViewStyle } from "react-native";
import ThemedText from "../ThemedText";

type Props = PressableProps & {
  style?: ViewStyle;
  color: keyof (typeof Colors)["light"];
  foreColor?: keyof (typeof Colors)["light"];
  text: string;
  children?: React.JSX.Element;
};

export default function JButton({
  style,
  color,
  foreColor,
  text,
  children,
  ...rest
}: Props) {
  const colors = useThemeColor();

  return (
    <Pressable
      android_ripple={{ color: colors.grayHidden, foreground: true }}
      style={[style, styles.container, { backgroundColor: colors[color] }]}
      {...rest}
    >
      <ThemedText variant="subtitle1" color={foreColor ?? "grayWhite"}>
        {text}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,

    flexDirection: "row",
    gap: 15,
    alignItems: "center",
  },
});
