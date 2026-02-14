import useThemeColor from "@/hook/useThemeColor";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Keyboard,
  Platform,
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
} from "react-native";

type Props = TextInputProps & {
  style?: TextStyle | TextStyle[];
  children?: React.JSX.Element;
};

export default function InputJText({ style, children, ...props }: Props) {
  const translateY = useRef(new Animated.Value(0)).current;
  const hscreen = Dimensions.get("window").height;
  const textInput = useRef<TextInput>(null);
  const [elevation, setElevation] = useState(0);
  const palete = useThemeColor();

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      onKeyboardShow
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      onKeyboardHide
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const onKeyboardShow = (e: any) => {
    if (textInput.current?.isFocused()) {
      let yto;
      const components: any = textInput.current;
      components?.measureInWindow(
        (x: number, y: number, width: number, height: number) => {
          yto = -e.endCoordinates.height + (hscreen - y - height - 30);
          // yto = -e.endCoordinates.height + (hscreen - y - height * 2);
        }
      );
      Animated.timing(translateY, {
        toValue: yto ?? 0,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setElevation(15));
    }
  };

  function onKeyboardHide(event: any) {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setElevation(0));
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          backgroundColor: palete.grayWhite,
          borderColor: palete.grayHidden,
          elevation,
        },
      ]}
    >
      {children}
      <TextInput ref={textInput} style={[styles.input, style]} {...props} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 12,
  },
  input: {
    flex: 1,
    height: 40,
    paddingHorizontal: 8,
  },
});
