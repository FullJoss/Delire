import useThemeColor from "@/hook/useThemeColor";
import { StyleSheet, View } from "react-native";

export default function DivTrans({
  children,
}: {
  children: React.JSX.Element | React.JSX.Element[];
}) {
  const theme = useThemeColor();
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.grayWhite,
          borderTopColor: theme.grayBackground,
        },
      ]}
    >
      {children}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderTopWidth: 2,
  },
});
