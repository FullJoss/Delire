import useThemeColor from "@/hook/useThemeColor";
import { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";

export default function LoaderIcon({ text }: { text?: string }) {
  const opacity = useRef(new Animated.Value(1)).current;

  const tik = () => {
    return Animated.timing(opacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    });
  };
  const tak = () => {
    return Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    });
  };

  const cycle = () => {
    tik().start(() => tak().start(cycle));
  };

  useEffect(() => {
    cycle();

    return () => {
      tik().stop();
      tak().stop();
    };
  }, []);

  const theme = useThemeColor();

  return (
    <View style={[styles.container, { backgroundColor: theme.grayWhite }]}>
      <ActivityIndicator color={theme.grayLight} size={40} />
      <Animated.View style={[{ opacity }]}>
        <ThemedText variant="subtitle2" color="grayLight">
          {text ?? "GenZ Socialy"}
        </ThemedText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1500,
    gap: 10,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
});
