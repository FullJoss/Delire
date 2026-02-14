import useThemeColor from "@/hook/useThemeColor";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useRef } from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";

type Props = {
  checked?: boolean;
  event: any;
};

export default function RadioBtn({ checked, event }: Props) {
  const colors = useThemeColor();
  const translateX = useRef(new Animated.Value(-20)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const animAppear = () => {
    Animated.timing(translateX, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
    Animated.timing(opacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  useFocusEffect(
    useCallback(() => {
      if (checked) {
        animAppear();
      } else {
        translateX.setValue(-20);
        opacity.setValue(0);
      }
    }, [checked])
  );

  return (
    <Pressable onPress={event} style={styles.container}>
      <View style={[styles.radio, { borderColor: colors.grayLight }]}>
        {checked && (
          <Animated.View
            style={[
              styles.radioInner,
              {
                backgroundColor: colors.tint,
                transform: [{ translateX }],
                opacity,
              },
            ]}
          />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 14,
    height: 14,
    borderRadius: 14,
  },
});
