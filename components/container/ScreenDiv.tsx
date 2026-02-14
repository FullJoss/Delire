import useThemeColor from "@/hook/useThemeColor";
import { View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
  children: any;
  padd?: number;
  dark?: boolean;
  gap?: number;
  style?: ViewStyle;
};

export default function ScreenDiv({
  children,
  padd = 0,
  dark,
  gap = 0,
  style,
}: Props) {
  const theme = useThemeColor();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={[
          styleImg,
          {
            padding: padd,
            gap: gap,
            backgroundColor: dark ? theme.grayDark : theme.grayWhite,
            overflow: "hidden",
          },
          style,
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styleImg = {
  flex: 1,
} satisfies ViewStyle;
