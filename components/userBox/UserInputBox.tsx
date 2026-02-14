import {
  BaseUrl,
  URLCommentNew,
  URLCommentNewReels,
} from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { userActive } from "@/hook/useUserActive";
import { Ionicons } from "@expo/vector-icons";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  ViewProps,
} from "react-native";

type Props = ViewProps & {
  post: any;
  handleAddNewComs?: any;
  isPost?: boolean;
};

export default function UserInputBox({
  style,
  post,
  handleAddNewComs,
  isPost,
  ...rest
}: Props) {
  const color = useThemeColor();
  let state = {
    styleInput: styles.containerBlock,
    inputOffset: useRef(new Animated.Value(0)).current,
  };

  const [comment, setComment] = useState("");
  const isIOS = Platform.OS === "ios";

  useEffect(() => {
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

  const onKeyboardShow = useCallback(
    (e: any) => {
      Animated.timing(state.inputOffset, {
        toValue: e.endCoordinates.height,
        duration: 250,
        useNativeDriver: false,
      }).start();
    },
    [state.inputOffset],
  ); // Dépend de state.inputOffset qui est un useRef (stable)

  const onKeyboardHide = useCallback(
    (e: any) => {
      Animated.timing(state.inputOffset, {
        toValue: 0,
        duration: e.duration,
        useNativeDriver: false,
      }).start();
    },
    [state.inputOffset],
  ); // Dépend de state.inputOffset

  const handleSend = useCallback(() => {
    if (!comment.trim()) return;
    Keyboard.dismiss();

    fetch(
      isPost
        ? URLCommentNew(post.id, comment)
        : URLCommentNewReels(post.id, comment),
    )
      .then((data) => data.json())
      .then((data) => {
        Alert.alert("Retour", JSON.stringify(data));
        setComment("");
        handleAddNewComs && handleAddNewComs(data);
      })
      .catch(() =>
        Alert.alert("Erreur d'envoi", "Impossible de publier le commentaire."),
      )
      .finally(() => {});
  }, [comment, post.id, handleAddNewComs]);

  return (
    <View style={style} {...rest}>
      <Animated.View
        style={[
          state.styleInput,
          {
            bottom: state.inputOffset,
            backgroundColor: color.grayWhite,
            elevation: 8,
          },
        ]}
      >
        <Image
          source={{ uri: BaseUrl + userActive.imagePath }}
          style={styles.iconPdp}
        />
        <TextInput
          style={[styles.textInput, { backgroundColor: color.grayBackground }]}
          multiline={true}
          placeholder="Placer un commentaire"
          placeholderTextColor={color.grayMedium}
          value={comment}
          onChangeText={setComment}
        />
        <Pressable onPress={handleSend}>
          <Ionicons name="send" size={24} color={color.grayDark} />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  containerBlock: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  iconPdp: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  textInput: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 14,
  },
});
