import { Icons } from "@/constants/icons";
import { Image, Pressable, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";

export default function MoviePage() {
  return (
    <View style={styles.container}>
      <View style={styles.videoContainer}></View>
      <View style={styles.barButton}>
        <Pressable style={styles.btnLike}>
          <Image source={Icons.like} style={styles.icon} />
          <ThemedText>5k like</ThemedText>
        </Pressable>
        <Pressable style={styles.btnLike}>
          <Image source={Icons.comment} style={styles.icon} />
          <ThemedText>5k comment</ThemedText>
        </Pressable>
        <Pressable style={styles.btnLike}>
          <Image source={Icons.search} style={styles.icon} />
          <ThemedText>Similar</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  videoContainer: {
    backgroundColor: "#f1f1fa",
    flex: 1,
  },
  icon: {
    width: 24,
    height: 24,
  },
  btnLike: {
    alignItems: "center",
  },
  barButton: {
    padding: 5,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    gap: "14%",
    justifyContent: "center",
  },
});
