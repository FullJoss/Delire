import { Colors } from "@/constants/colors";
import useThemeColor from "@/hook/useThemeColor";
import { Animated, View, ViewStyle } from "react-native";

type Props = ViewStyle & {
  translateX: Animated.Value;
  color1: keyof (typeof Colors)["light"];
  color2: keyof (typeof Colors)["light"];
  style?: ViewStyle;
};

export default function ProgressBar({
  style,
  translateX,
  color1,
  color2,
  ...rest
}: Props) {
  const colors = useThemeColor();

  return (
    <View
      style={[localStyle, style, { backgroundColor: colors[color1] }]}
      {...rest}
    >
      <Animated.View
        style={[
          insideStyle,
          {
            transform: [{ translateX }],
            backgroundColor: colors[color2],
          },
        ]}
      ></Animated.View>
    </View>
  );
}

const localStyle = {
  borderRadius: 10,
  height: 3,
  overflow: "hidden",
} satisfies ViewStyle;
const insideStyle = {
  flex: 1,
} satisfies ViewStyle;
