import { Conversation, Person } from "@/constants/TypeDTO";
import {
  URLAllChat,
  URLChatStartFirst,
  URLFollowing,
} from "@/constants/URLServer";
import { Link, router } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  View,
} from "react-native";
import ThemedText from "../ThemedText";
import UserBoxMsg from "../userBox/UserBoxMsg";
import UserBoxRounded from "../userBox/UserBoxRounded";
import { userActive } from "@/hook/useUserActive";
import { useFocusEffect } from "@react-navigation/native";
import useThemeColor from "@/hook/useThemeColor";
import DivTrans from "../container/DivTrans";

export default function ChatPage() {
  const theme = useThemeColor();

  const [liste, setListe] = useState<{
    conversation: Conversation[];
    allUser: Array<any>;
  }>({ conversation: [], allUser: [] });

  const [isFetching, setFetching] = useState(true);

  const [page, setPage] = useState(1);
  const [finished, setFinished] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setFetching(true);
      fetch(URLAllChat(userActive.id, 0, 10))
        .then((data) => data.json())
        .then((data) => {
          if (data.page.totalPages <= 1) setFinished(true);

          fetch(URLFollowing(userActive.id))
            .then((data1) => data1.json())
            .then((data1) => {
              setListe({
                conversation: data.content ?? [],
                allUser: data1 ?? [],
              });
            })
            .catch((err) => Alert.alert("Error", err.toString()));
        })
        .catch((err) => Alert.alert("Error all chat", err.toString()))
        .finally(() => setFetching(false));
    }, [])
  );

  const handleMore = () => {
    if (finished || liste.conversation.length == 0) return;
    setFetching(true);
    fetch(URLAllChat(userActive.id, page, 10))
      .then((data) => data.json())
      .then((data) => {
        if (data.page.totalPages <= page) {
          setFinished(true);
          return;
        }
        setListe((prev) => ({
          conversation: [...prev.conversation, ...data.content],
          allUser: prev.allUser,
        }));
        setPage((prev) => prev + 1);
      })
      .catch((err) => Alert.alert("Error all chat", err.toString()))
      .finally(() => setFetching(false));
  };

  const onFollowingPress = (user: any) => {
    setFetching(true);
    fetch(URLChatStartFirst(user.id))
      .then((convers) => convers.json())
      .then((convers) => {
        router.navigate({
          pathname: "/message",
          params: { conv: JSON.stringify(convers) },
        });
      })
      .catch((err) => Alert.alert("error", err.toString()))
      .finally(() => setFetching(false));
  };

  return (
    <DivTrans>
      <ThemedText variant="body3" color="grayLight">
        Personnes avec qui interagir
      </ThemedText>
      <FlatList
        contentContainerStyle={styles.header}
        ListFooterComponent={
          isFetching ? (
            <ActivityIndicator size={"small"} color={theme.grayLight} />
          ) : null
        }
        horizontal={true}
        data={liste.allUser}
        renderItem={(item: any) => (
          <UserBoxRounded
            onPress={() => onFollowingPress(item.item)}
            user={item.item}
          />
        )}
      />
      <ThemedText variant="body3" color="grayLight" style={styles.bodyText}>
        Conversation récent
      </ThemedText>
      <FlatList
        onEndReached={handleMore}
        ListFooterComponent={
          isFetching ? (
            <ActivityIndicator size={"large"} color={theme.grayLight} />
          ) : null
        }
        keyboardShouldPersistTaps={"always"}
        contentContainerStyle={styles.bodyScroll}
        data={liste.conversation}
        renderItem={({ item }) => {
          const isAuthor = item.author.id == userActive.id;
          const user = isAuthor ? item.other : item.author;

          let shortMsg =
            item.lastMsg.length > 35
              ? item.lastMsg.slice(0, 35) + "..."
              : item.lastMsg;

          if (
            (item.lastIsAuthor && isAuthor) ||
            !(item.lastIsAuthor || isAuthor)
          )
            shortMsg = "Vous : " + shortMsg;

          return (
            <Link
              href={{
                pathname: "/message",
                params: { conv: JSON.stringify(item) },
              }}
              asChild
            >
              <UserBoxMsg user={user} info={shortMsg} online={item.online} />
            </Link>
          );
        }}
      />
    </DivTrans>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  header: {
    gap: 20,
    paddingVertical: 12,
    marginBottom: 15,
  },
  bodyText: {
    paddingBottom: 10,
  },
  bodyScroll: {
    height: "100%",
    gap: 12,
  },
});
