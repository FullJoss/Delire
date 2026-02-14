import { DefaultPdp } from "@/constants/icons";
import { Person } from "@/constants/TypeDTO";
import { BaseUrl } from "@/constants/URLServer";
import {
  Image,
  Pressable,
  PressableProps,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import ThemedText from "../ThemedText";
import UserBoxRounded from "./UserBoxRounded";

type Props = PressableProps & {
  user: Person;
  checked?: boolean;
  style?: ViewStyle;
  info?: string;
  online: boolean;
};

export default function UserBoxMsg({
  style,
  user,
  checked,
  info,
  online,
  ...rest
}: Props) {
  if (!user) return;

  return (
    <Pressable style={[styles.header, style]} {...rest}>
      <UserBoxRounded size={35} user={user} online={online} />
      <View style={styles.textSpace}>
        <ThemedText variant="subtitle1" color="grayDark">
          {user.name ?? "Unknown"}
        </ThemedText>
        <ThemedText variant="body2" color="grayLight">
          {info ?? "Demarer la conversation"}
        </ThemedText>
      </View>
      <ThemedText variant="headline">...</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  pdp: {
    width: 35,
    height: 35,
    borderRadius: 30,
  },
  textSpace: {
    flex: 1,
  },
});
