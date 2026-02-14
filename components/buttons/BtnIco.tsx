import { Colors } from "@/constants/colors";
import useThemeColor from "@/hook/useThemeColor";
import { JSX } from "react";
import { Pressable, PressableProps, ViewStyle } from "react-native";

type Props = PressableProps & {
  style?: ViewStyle;
  color?: keyof (typeof Colors)["light"];
};
export default function BtnIco({ style, color, ...rest }: Props) {
  const theme = useThemeColor();
  return (
    <Pressable
      style={[
        styleSup,
        style,
        { backgroundColor: theme[color ?? "grayBackground"] },
      ]}
      {...rest}
    />
  );
}

const styleSup = {
  padding: 10,
  borderRadius: 8,
} satisfies ViewStyle;
