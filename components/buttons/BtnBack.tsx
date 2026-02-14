import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ViewStyle } from "react-native";
import ThemedText from "../ThemedText";

type BtnBackProps = {
  dark?: boolean;
  onclick?: () => void;
};

export default function BtnBack({ dark, onclick }: BtnBackProps) {
  const color = useThemeColor();

  return (
    <Pressable
      style={[
        btnBack,
        { backgroundColor: dark ? "transparent" : color.grayBackground },
      ]}
      onPress={onclick ? onclick : router.back}
    >
      <Ionicons
        name="arrow-back"
        size={22}
        color={color[dark ? "grayWhite" : "grayDark"]}
      />
    </Pressable>
  );
}

const btnBack = {
  padding: 10,
  borderRadius: 8,
  flexDirection: "row",
  alignItems: "center",
  gap: 5,
} satisfies ViewStyle;
