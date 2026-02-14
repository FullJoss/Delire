import { Person } from "@/constants/TypeDTO";
import { BaseUrl } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import ThemedText from "../ThemedText";

const wscreen = Dimensions.get("window").width;

export default function UserVideo({
  labelVideo,
  user,
  isVisible,
}: {
  labelVideo: string;
  isVisible: boolean;
  user: Person | null;
}) {
  const STATUSBAR_H = StatusBar.currentHeight || 0;

  const translateY = useRef(new Animated.Value(-60)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const [viewMore, setViewMore] = useState(false);
  const theme = useThemeColor();

  const [isBottom, setIsBottom] = useState(true);
  const switchBottomBtn = () => {
    Animated.timing(translateY, {
      toValue: isBottom ? 0 : isVisible ? 0 : 50,
      duration: 150,
      useNativeDriver: true,
    }).start();
    //translateY.setValue(!isBottom ? (isVisible ? -60 : -10) : 0);
    setIsBottom(!isBottom);
  };

  useEffect(() => {
    if (!isBottom) return;
    Animated.timing(translateY, {
      toValue: isVisible ? 0 : 50,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [isVisible]);

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: isBottom ? (isVisible ? 10 : 60) : 10,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(translateY, {
        toValue: isBottom ? (isVisible ? 0 : 50) : 0,
        duration: 150,
        useNativeDriver: true,
      }).start();
    });
    Animated.timing(opacity, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    });
  }, [labelVideo]);

  const letsViewMore = () => {
    setViewMore((prev) => !prev);
  };

  return (
    <Animated.View
      style={[
        styles.container,
        isBottom ? { bottom: STATUSBAR_H + 62 } : { top: STATUSBAR_H },
        { transform: [{ translateY }], opacity },
      ]}
    >
      <Pressable
        onPress={letsViewMore}
        style={[
          styles.subcontainer,
          {
            opacity: viewMore ? 1 : 0.8,
          },
        ]}
      >
        <Image source={{ uri: BaseUrl + user?.imagePath }} style={styles.pdp} />
        <View
          style={{
            height: viewMore ? "100%" : 40,
          }}
        >
          <ThemedText color="grayWhite" variant="subtitle1">
            {user?.name}
          </ThemedText>
          <ThemedText
            style={{
              width: wscreen - 160,
            }}
            color="grayWhite"
            variant="body2"
          >
            {labelVideo}
          </ThemedText>
        </View>
      </Pressable>
      <View style={styles.btnContainer}>
        <Pressable onPress={switchBottomBtn} style={styles.btn}>
          <Ionicons
            name={isBottom ? "arrow-up" : "arrow-down"}
            size={20}
            color={theme.grayWhite}
          />
        </Pressable>
        <Pressable onPress={switchBottomBtn} style={styles.btn}>
          <Ionicons
            name="arrow-redo-outline"
            size={20}
            color={theme.grayWhite}
          />
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    position: "absolute",
    zIndex: 1000,
    left: 0,
    right: 0,
    backgroundColor: "#0000004b",
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btnContainer: {
    flexDirection: "row",
  },
  subcontainer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  pdp: {
    width: 34,
    height: 34,
    borderRadius: 20,
    resizeMode: "cover",
  },
  btn: {
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
});
