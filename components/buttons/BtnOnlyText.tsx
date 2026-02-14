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
  isCenter?: boolean;
};

export default function BtnOnlyText({
  style,
  color,
  foreColor,
  text,
  children,
  isCenter,
  ...rest
}: Props) {
  const colors = useThemeColor();

  return (
    <Pressable
      style={[
        style,
        styles.container,
        {
          backgroundColor: colors[color],
          justifyContent: isCenter ? "center" : "flex-start",
        },
      ]}
      {...rest}
    >
      {children}
      <ThemedText
        style={[{ textAlign: "center" }, !children && { flex: 1 }]}
        variant="subtitle1"
        color={foreColor ?? "grayWhite"}
      >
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
    gap: 10,
    alignItems: "center",
  },
});
