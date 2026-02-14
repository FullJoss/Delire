import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps, ViewStyle } from "react-native";

type Props = PressableProps & {
  style?: ViewStyle;
};

export default function BtnRounded({ style, children, ...rest }: Props) {
  const theme = useThemeColor();
  return (
    <Pressable
      style={[btnContainer, style, { borderColor: theme.grayDark }]}
      {...rest}
    >
      {children}
    </Pressable>
  );
}

const btnContainer = {
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 22,
  width: 44,
  height: 44,
  borderWidth: 1,
} satisfies ViewStyle;
