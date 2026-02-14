import { Colors } from "@/constants/colors";
import useThemeColor from "@/hook/useThemeColor";
import { StyleSheet, Text, TextProps } from "react-native";

type Props = TextProps & {
  color?: keyof (typeof Colors)["light"];
  variant?: keyof typeof styles;
};

export default function ThemedText({ style, color, variant, ...rest }: Props) {
  const colors = useThemeColor();
  const fontFamily =
    variant?.includes("subtitle") ||
    variant === "headline" ||
    variant === "specialTitle"
      ? "Poppins-Bold"
      : "Poppins";

  return (
    <Text
      style={[
        styles[variant ?? "body3"],
        {
          color: colors[color ?? "grayDark"],
          fontFamily,
        },
        style,
      ]}
      {...rest}
    ></Text>
  );
}

const styles = StyleSheet.create({
  body3: {
    fontSize: 10,
    lineHeight: 16,
  },
  body1: {
    fontSize: 14,
    lineHeight: 16,
  },
  body2: {
    fontSize: 12,
    lineHeight: 16,
  },
  caption: {
    fontSize: 8,
    lineHeight: 12,
  },
  subtitle1: {
    fontSize: 14,
    lineHeight: 16,
  },
  subtitle2: {
    fontSize: 12,
    lineHeight: 16,
  },
  subtitle3: {
    fontSize: 10,
    lineHeight: 16,
  },
  subtitle0: {
    fontSize: 16,
    lineHeight: 22,
  },
  headline: {
    fontSize: 22,
    lineHeight: 32,
  },
  minititle: {
    fontSize: 19,
    lineHeight: 32,
  },
  specialTitle: {
    fontSize: 20,
    lineHeight: 25,
  },
});
