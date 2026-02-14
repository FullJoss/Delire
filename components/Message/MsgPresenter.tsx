import { MessageDTO } from "@/constants/TypeDTO";
import { Animated, Image, Pressable, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import { BaseUrl } from "@/constants/URLServer";
import { useEffect, useRef } from "react";
import { router } from "expo-router";

export default function MsgPresenter({
  isAuthor,
  item,
  color,
}: {
  isAuthor: boolean;
  item: MessageDTO;
  color: string;
}) {
  const translateX = useRef(new Animated.Value(isAuthor ? 10 : -10)).current;

  const start = Animated.timing(translateX, {
    toValue: 0,
    duration: 300,
    useNativeDriver: true,
  });

  useEffect(() => {
    start.start();

    return () => {
      start.stop();
    };
  }, []);

  const dateStr = new Date(item.date).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Animated.View
      style={{
        transform: [{ translateX }],
        alignItems: isAuthor ? "flex-end" : "flex-start",
      }}
    >
      <ThemedText variant="caption" color="grayLight">
        {dateStr}
      </ThemedText>
      <ThemedText
        variant="body1"
        style={[
          styles.msg,
          {
            backgroundColor: color,
            borderBottomRightRadius: isAuthor ? 0 : 10,
            borderBottomLeftRadius: item.url && !isAuthor ? 0 : 10,
          },
          isAuthor ? styles.msgRight : styles.msgLeft,
        ]}
        color={isAuthor ? "grayWhite" : "grayDark"}
      >
        {item.content}
      </ThemedText>
      {item.url && item.url.trim() && (
        <Pressable
          onPress={() =>
            router.navigate(
              `/imageViewer?uri=${encodeURIComponent(BaseUrl + item.url)}`
            )
          }
        >
          <Image
            source={{ uri: BaseUrl + item.url }}
            style={[
              styles.image,
              {
                borderColor: color,
                borderTopRightRadius: item.content && isAuthor ? 0 : 10,
                borderTopLeftRadius: item.url && !isAuthor ? 0 : 10,
              },
            ]}
          />
        </Pressable>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  msg: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  msgLeft: {
    borderTopRightRadius: 12,
    alignSelf: "flex-start",
  },
  msgRight: {
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
    alignSelf: "flex-end",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  contentStyleMsg: {
    gap: 0,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  image: {
    width: 300,
    height: 200,
    borderRadius: 8,
    borderWidth: 2,
    resizeMode: "cover",
  },
});
