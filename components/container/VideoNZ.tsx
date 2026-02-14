import { URLVideo } from "@/constants/URLServer";
import { useVideoPlayer, VideoView } from "expo-video";
import { Animated, PanResponderInstance, StyleSheet, View } from "react-native";

export default function VideoNZ({
  pivot,
  panResponder,
  translate,
  video,
  trans,
}: {
  trans: number;
  video: string;
  pivot: Animated.Value;
  translate: Animated.Value;
  panResponder: PanResponderInstance;
}) {
  const player = useVideoPlayer(URLVideo + "/" + video);
  const isPivot = translate == pivot;
  if (!isPivot) return <View></View>;

  return (
    <Animated.View
      style={[
        styles.containerVid,
        { transform: [{ translateY: translate }], opacity: isPivot ? 1 : 0 },
      ]}
    >
      {isPivot ? (
        <VideoView
          style={[styles.video, { transform: [{ translateY: trans }] }]}
          player={player}
          {...panResponder.panHandlers}
        />
      ) : (
        <VideoView
          style={[styles.video, { transform: [{ translateY: trans }] }]}
          player={player}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  containerVid: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  video: {
    flex: 1,
  },
});
