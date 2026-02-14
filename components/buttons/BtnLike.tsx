import { URLPostLike } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { userActive } from "@/hook/useUserActive";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  PressableProps,
  StyleSheet,
  ViewStyle,
} from "react-native";
import ThemedText from "../ThemedText";
import BtnRounded from "./BtnRounded";

type Props = PressableProps & {
  idPost: number;
  likeCount: number;
  youLikeThis: boolean;
  style?: ViewStyle;
};

export default function BtnLike({
  idPost,
  likeCount,
  youLikeThis,
  style,
  ...rest
}: Props) {
  const colors = useThemeColor();
  const [state, setState]: any = useState({
    likeCount: likeCount ?? 0,
    youLikedThis: youLikeThis,
    colorButton: youLikeThis ? colors.tint : colors.grayBackground,
    colorText: youLikeThis ? "grayWhite" : "grayWhite",
  });

  const handleClick = () => {
    fetch(URLPostLike(idPost, userActive.id))
      .then((data) => data.text())
      .then((data) => {
        const newBoolLike = !state.youLikedThis;
        setState({
          likeCount: parseInt(data),
          youLikedThis: newBoolLike,
          colorButton: newBoolLike ? colors.tint : colors.grayBackground,
          colorText: newBoolLike ? "grayWhite" : "grayDark",
        });
      })
      .catch((reason) => Alert.alert(String(reason)));
  };

  return (
    <BtnRounded onPress={handleClick} {...rest}>
      <Ionicons
        name={state.youLikedThis ? "heart" : "heart-outline"}
        size={20}
        color={state.youLikedThis ? colors.heart : colors.grayDark}
      />
    </BtnRounded>
  );
}
