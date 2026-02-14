import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Alert, Pressable, StyleSheet } from "react-native";
import BtnRounded from "./BtnRounded";
import { useNavigation } from "@react-navigation/native";

type Props = {
  post: any;
};

export default function BtnComment({ post }: Props) {
  const color = useThemeColor();
  const postStr = JSON.stringify(post);

  return (
    <Link
      href={{
        pathname: "/commentPost",
        params: { post: postStr },
      }}
      asChild
    >
      <BtnRounded>
        <Ionicons name="chatbox-outline" size={20} color={color.grayDark} />
      </BtnRounded>
    </Link>
  );
}
