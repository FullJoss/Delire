import { BaseUrl } from "@/constants/URLServer";
import { Colors } from "@/constants/colors";
import { DefaultPdp } from "@/constants/icons";
import useThemeColor from "@/hook/useThemeColor";
import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from "react-native";
import ThemedText from "../ThemedText";
import RadioBtn from "../buttons/RadioBtn";
import Row from "../container/Row";
import { Person } from "@/constants/TypeDTO";

type Props = ViewProps & {
  user: Person;
  btnLabel?: string;
  handleClick?: any;
  checked?: boolean;
  style?: ViewStyle;
  color?: keyof (typeof Colors)["light"];
  btnColor?: keyof (typeof Colors)["light"];
  backColor?: keyof (typeof Colors)["light"];
  children?: React.JSX.Element;
};

export default function UserBox({
  style,
  user,
  btnLabel,
  handleClick,
  color,
  checked,
  btnColor,
  backColor,
  children,
  ...rest
}: Props) {
  if (!user) return;

  const theme = useThemeColor();

  const shortBio =
    user.bio.length > 25 ? user.bio.slice(0, 25) + "..." : user.bio;

  return (
    <Row
      px={5}
      py={5}
      gap={20}
      {...rest}
      style={{
        borderRadius: 25,
      }}
    >
      <View style={styles.userInfo}>
        <Image
          source={
            user.imagePath ? { uri: BaseUrl + user.imagePath } : DefaultPdp
          }
          style={styles.pdp}
        />
        <View>
          <ThemedText variant="subtitle1" color={color ?? "grayDark"}>
            {user.name ?? "Unknown"}
          </ThemedText>
          <ThemedText variant="body3" color={color ?? "grayMedium"}>
            {shortBio}
          </ThemedText>
        </View>
      </View>
      {btnLabel && (
        <Pressable
          onPress={handleClick}
          style={[styles.btn, { borderColor: theme.tint }]}
        >
          <ThemedText variant="subtitle2" color="tint">
            {btnLabel}
          </ThemedText>
          {children}
        </Pressable>
      )}
      {checked != null && handleClick && (
        <RadioBtn checked={checked} event={handleClick} />
      )}
    </Row>
  );
}

const styles = StyleSheet.create({
  pdp: {
    width: 35,
    height: 35,
    borderRadius: 30,
  },
  userInfo: {
    flex: 1,
    flexDirection: "row",
    gap: 12,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 30,
    borderWidth: 1,
    width: 100,
  },
});
