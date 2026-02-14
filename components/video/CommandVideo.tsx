import { Reels } from "@/constants/TypeDTO";
import { URLReelsLike } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import { router } from "expo-router";
import { HeartSVG } from "../icons/heartSVG";
type Props = { reels: Reels | null; setLike?: (n: number) => void };

export default function CommandVideo({ reels, setLike }: Props) {
  const theme = useThemeColor();
  const [nlike, setNlike] = useState(reels?.likeCount ?? -1);
  const [liked, setLiked] = useState(reels?.liked);

  useEffect(() => {
    setNlike(reels?.likeCount ?? -1);
    setLiked(reels?.liked);
  }, [reels]);

  const onLike = () => {
    if (!reels || !setLike) return;
    fetch(URLReelsLike(reels.id))
      .then((count) => count.text())
      .then((count) => {
        const n = parseInt(count);
        setNlike(n);
        setLike(n);
        setLiked((prev) => !prev);
      })
      .catch((err) => Alert.alert("Error", String(err)));
  };

  return (
    <View style={styles.barButton}>
      <Pressable style={styles.btnLike} onPress={onLike}>
        <HeartSVG liked={liked} />
        <ThemedText variant="subtitle2" color="grayWhite">
          {nlike}
        </ThemedText>
      </Pressable>
      <Pressable
        onPress={() =>
          reels && router.push(`/commentPost?reels=${JSON.stringify(reels)}`)
        }
        style={styles.btnLike}
      >
        <Ionicons name="chatbubble-outline" size={28} color={theme.grayWhite} />
        <ThemedText variant="subtitle2" color="grayWhite">
          {reels?.commentCount ?? "0"}
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  btnLike: {
    alignItems: "center",
    padding: 10,
    backgroundColor: "#0000004b",
    borderRadius: 21,
  },
  barButton: {
    position: "absolute",
    bottom: 135,
    right: 5,
    gap: 10,
    justifyContent: "center",
  },
});
