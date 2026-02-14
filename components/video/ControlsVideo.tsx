import { BaseUrl } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import {
  AVPlaybackStatus,
  AVPlaybackStatusSuccess,
  ResizeMode,
  Video,
} from "expo-av";
import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import ProgressCtrlVideo from "./ProgressCtrlVideo";
const { width, height } = Dimensions.get("window");

type Props = {
  uri: string;
  shouldPlay: boolean;
  setVisible: any;
  isVisible: boolean;
  test?: boolean;
};

export default function ControlsVideo({
  uri,
  shouldPlay,
  setVisible,
  isVisible,
  test,
}: Props) {
  const STATUSBAR_H = StatusBar.currentHeight || 0;
  const theme = useThemeColor();
  const [isPlaying, setPlaying] = useState<boolean>(shouldPlay);
  const [stat, setStat] = useState<AVPlaybackStatus | null>(null);
  const loadedStatus = stat?.isLoaded
    ? (stat as AVPlaybackStatusSuccess)
    : null;

  const videoRef = useRef<Video | null>(null);

  const playPause = async () => {
    if (!videoRef.current) return;

    const status = await videoRef.current.getStatusAsync();

    if (status.isLoaded) {
      setVisible(true);
      if (status.isPlaying) {
        await videoRef.current.pauseAsync();
        setPlaying(false);
      } else {
        await videoRef.current.playAsync();
        setPlaying(true);
      }
    }
  };

  const forward = async () => {
    setVisible(true);
    if (!videoRef.current) return;

    const status = await videoRef.current.getStatusAsync();
    if (status.isLoaded) {
      await videoRef.current.setPositionAsync(status.positionMillis + 10000);
    }
  };

  const backward = async () => {
    setVisible(true);
    if (!videoRef.current) return;

    const status = await videoRef.current.getStatusAsync();
    if (status.isLoaded) {
      await videoRef.current.setPositionAsync(
        Math.max(status.positionMillis - 10000, 0)
      );
    }
  };

  const handleSeek = async (millis: number) => {
    if (!videoRef.current) return;
    if (stat?.isLoaded) {
      await videoRef.current.setPositionAsync(millis);
    }
  };

  const containerPress = () => {
    setVisible(!isVisible);
  };

  useEffect(() => {
    setPlaying(shouldPlay);
  }, [shouldPlay]);

  return (
    <Pressable
      onPress={containerPress}
      style={test ? { flex: 1 } : { height: height - STATUSBAR_H, width }}
    >
      <Video
        ref={(ref: any) => (videoRef.current = ref)}
        source={{ uri: BaseUrl + uri }}
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay={shouldPlay}
        isLooping
        style={{ flex: 1 }}
        onPlaybackStatusUpdate={setStat}
      />
      <View style={[styles.divCtrl, { opacity: isVisible ? 1 : 0 }]}>
        <Pressable style={styles.btnCtrl} onPress={backward}>
          <Ionicons
            name="play-back-outline"
            size={24}
            color={theme.grayWhite}
          />
        </Pressable>
        <Pressable style={styles.btnCtrl} onPress={playPause}>
          <Ionicons
            name={isPlaying ? "pause-outline" : "play-outline"}
            size={24}
            color={theme.grayWhite}
          />
        </Pressable>
        <Pressable style={styles.btnCtrl} onPress={forward}>
          <Ionicons
            name="play-forward-outline"
            size={24}
            color={theme.grayWhite}
          />
        </Pressable>
      </View>
      <ProgressCtrlVideo
        isVisible={isVisible}
        knobSize={12}
        barHeight={3}
        durationMillis={loadedStatus?.durationMillis ?? 0}
        positionMillis={loadedStatus?.positionMillis ?? 0}
        onSeek={handleSeek}
        showTime={true}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  divCtrl: {
    position: "absolute",
    top: (height - 20) / 2,
    alignSelf: "center",
    flexDirection: "row",
    gap: 15,
  },
  btnCtrl: {
    backgroundColor: "#0000004b",
    width: 48,
    height: 48,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
