import { View, ViewProps, ViewStyle } from "react-native";

type Props = ViewProps & {
  style?: ViewStyle | ViewStyle[] | undefined | false;
  gap?: number;
  spacebeetwen?: boolean;
  px?: number;
  py?: number;
};

export default function Row({
  style,
  gap,
  spacebeetwen,
  px,
  py,
  ...other
}: Props) {
  return (
    <View
      style={[
        {
          paddingHorizontal: px ?? 0,
          paddingVertical: py ?? 0,
          flexDirection: "row",
          alignItems: "center",
          gap: gap ?? 4,
          justifyContent: spacebeetwen ? "space-between" : "flex-start",
        },
        style,
      ]}
      {...other}
    />
  );
}
