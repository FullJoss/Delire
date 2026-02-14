import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
} from "react-native";
import Row from "../container/Row";
import { LinearGradient } from "expo-linear-gradient";
import BtnBack from "../buttons/BtnBack";

type Props = {
  msg: string;
  setMsg: any;
  handleClick: any;
  handleClean: any;
  handleKeyAppear?: any;
  handleKeyDisappear?: any;
  imgUri?: string | null;
};

export default function InputChatBox({
  msg,
  setMsg,
  handleClick,
  handleClean,
  imgUri,
  handleKeyAppear,
  handleKeyDisappear,
}: Props) {
  let inputOffset = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const isIOS = Platform.OS === "ios";

    const show = Keyboard.addListener(
      isIOS ? "keyboardWillShow" : "keyboardDidShow",
      onKeyboardShow,
    );
    const hide = Keyboard.addListener(
      isIOS ? "keyboardWillHide" : "keyboardDidHide",
      onKeyboardHide,
    );

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  const onKeyboardShow = (e: any) => {
    handleKeyAppear && handleKeyAppear(e.endCoordinates.height);
    Animated.timing(inputOffset, {
      toValue: -10,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const onKeyboardHide = (e: any) => {
    handleKeyDisappear && handleKeyDisappear();
    Animated.timing(inputOffset, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const palete = useThemeColor();

  return (
    <Animated.View
      style={[
        styles.barInput,
        {
          transform: [{ translateY: inputOffset }],
          backgroundColor: palete.grayWhite,
        },
      ]}
    >
      {imgUri && <Image source={{ uri: imgUri }} style={styles.imageTake} />}
      <Row
        px={10}
        style={{
          flex: 1,
          backgroundColor: palete.grayBackground,
          borderRadius: 20,
        }}
      >
        <Pressable>
          <Ionicons
            name="chatbox-ellipses-outline"
            size={15}
            color={palete.tint}
          />
        </Pressable>
        <TextInput
          style={styles.inputTxt}
          placeholder="Votre message ..."
          placeholderTextColor={palete.grayLight}
          value={msg}
          onChangeText={setMsg}
          multiline={true}
        />
        {(msg || imgUri) && (
          <Pressable onPress={handleClean}>
            <Ionicons name="close" size={20} color={palete.grayLight} />
          </Pressable>
        )}
      </Row>
      <Pressable
        onPress={handleClick}
        style={[styles.btnSend, { backgroundColor: palete.tint }]}
      >
        <Ionicons name="send" size={16} color={palete.grayWhite} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  barInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  inputTxt: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    maxHeight: 120,
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  btnSend: {
    padding: 10,
    borderRadius: 100,
  },
  imageTake: {
    position: "absolute",
    top: -95,
    left: 20,
    borderRadius: 8,
    width: 100,
    height: 90,
    resizeMode: "cover",

    elevation: 5,
  },
});
