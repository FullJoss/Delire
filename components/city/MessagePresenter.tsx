import { BaseUrl } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Animated,
  Image,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import ThemedText from "../ThemedText";
import { userActive } from "@/hook/useUserActive";
import { router, useFocusEffect } from "expo-router";
import { MessageDTO, Person } from "@/constants/TypeDTO";
import { DefaultPdp } from "@/constants/icons";
import Row from "../container/Row";
import React, { useCallback, useRef } from "react";

type Props = {
  item: MessageDTO;
  authorList: Person[];
  index: number;
  delivered: boolean;
};

function MessagePresenter({ item, authorList, index, delivered }: Props) {
  const theme = useThemeColor();

  // AFFICHAGE MESSAGE NOTIFICATION
  if (item.content.includes(":Richia:"))
    return (
      <ThemedText
        style={[styles.notif, { backgroundColor: theme.grayBackground }]}
        variant="body3"
        color="grayMedium"
      >
        <Ionicons name="person-add-outline" size={12} /> {item.content.slice(8)}
      </ThemedText>
    );

  const date = new Date(item.date);
  const dateStr = date.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
  const hourStr = `${date.getHours()}:${date.getMinutes()}`;

  const isAuthor = item.idAuthor == userActive.id;

  const color = isAuthor ? theme.tint4 : theme.grayBackground;

  const refAnim = useRef(
    new Animated.ValueXY({
      x: isAuthor ? 20 : -20,
      y: 0,
    }),
  ).current;

  useFocusEffect(
    useCallback(() => {
      Animated.timing(refAnim, {
        toValue: {
          x: 0,
          y: 1,
        },
        duration: 250,
        useNativeDriver: true,
        delay: index * 10,
      }).start();
    }, []),
  );

  // AFFICHAGE MESSAGE AUTEUR
  if (isAuthor)
    return (
      <Animated.View
        style={{
          alignItems: "flex-end",
          transform: [{ translateX: refAnim.x }],
          opacity: refAnim.y,
        }}
      >
        <ThemedText>
          {hourStr} - {dateStr}
        </ThemedText>
        <View
          style={[
            styles.msg,
            {
              backgroundColor: color,
              paddingLeft: item.url ? 4 : 12,
              paddingTop: item.url ? 4 : 6,
            },
            styles.msgRight,
          ]}
        >
          {item.url && (
            <Pressable
              onPress={() =>
                router.push(
                  `/imageViewer?uri=${encodeURIComponent(BaseUrl + item.url)}&t=${Date.now()}`,
                )
              }
            >
              <Image
                source={{ uri: BaseUrl + item.url }}
                style={styles.image}
              />
            </Pressable>
          )}

          <ThemedText variant="body1">{item.content}</ThemedText>

          <Ionicons
            style={{
              position: "absolute",
              bottom: -2,
              right: -7,
              backgroundColor: delivered ? theme.tint2 : theme.grayWhite,
              borderRadius: 10,
            }}
            name="checkmark-circle-outline"
            size={18}
            color={delivered ? theme.grayWhite : theme.tint2}
          />
        </View>
      </Animated.View>
    );

  const author = authorList.find((a) => a.id === item.idAuthor);

  if (!author) {
    Alert.alert(
      "Retour",
      "Undefined author : id user : " +
        item.idAuthor +
        "  moi ;" +
        userActive.id,
    );
    return;
  }

  // AFFICHAGE MESSAGE AUTRE
  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: "70%",
          transform: [{ translateX: refAnim.x }],
          opacity: refAnim.y,
        },
      ]}
    >
      <View>
        <Image
          source={
            author.imagePath ? { uri: BaseUrl + author.imagePath } : DefaultPdp
          }
          style={styles.pdpContainer}
        />
        <Row gap={0}>
          <Ionicons name="time-outline" size={12} color={theme.grayLight} />
          <ThemedText variant="body3" color="grayLight">
            {hourStr}
          </ThemedText>
        </Row>
      </View>
      <View>
        <Row gap={0}>
          <ThemedText style={styles.cityTextStyle} variant="body3">
            {author.name}
          </ThemedText>
          <ThemedText variant="subtitle3" color="tint2">
            - {dateStr}
          </ThemedText>
        </Row>
        <ThemedText
          variant="body1"
          style={[styles.msg, { backgroundColor: color }, styles.msgLeft]}
          color="grayDark"
        >
          {item.content}
        </ThemedText>
        {item.url && (
          <Pressable
            onPressIn={() =>
              router.push(
                `/imageViewer?uri=${encodeURIComponent(BaseUrl + item.url)}`,
              )
            }
          >
            <Image
              source={{ uri: BaseUrl + item.url }}
              style={[styles.image, { borderColor: color }]}
            />
          </Pressable>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  msg: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: "flex-end",
    gap: 8,
  },
  msgLeft: {
    alignSelf: "flex-start",
  },
  msgRight: {
    maxWidth: "70%",
    alignSelf: "flex-end",
  },
  pdpContainer: {
    width: 35,
    height: 35,
    resizeMode: "cover",
    borderRadius: 40,
  },
  cityTextStyle: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "cover",
    borderRadius: 8,
  },
  notif: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 4,
    textAlign: "center",
    alignSelf: "center",
  },
});

export default React.memo(MessagePresenter, (prevProps, nextProps) => {
  return (
    prevProps.item.id === nextProps.item.id &&
    prevProps.delivered === nextProps.delivered &&
    prevProps.authorList === nextProps.authorList
  );
});
