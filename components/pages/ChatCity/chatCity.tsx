import BtnOnlyText from "@/components/buttons/BtnOnlyText";
import ChatCityPresenter from "@/components/city/ChatCityPresenter";
import SearchInput from "@/components/input/SearchInput";
import ThemedText from "@/components/ThemedText";
import { URLChatCityAll, URLChatCityJoin } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { userActive } from "@/hook/useUserActive";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { Link, router } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  View,
} from "react-native";

export default function ChatCityPage() {
  const palete = useThemeColor();

  const [isFetching, setFetching] = useState(true);
  const [search, setSearch] = useState("");
  const [list, setList] = useState<{ origin: Array<any>; view: Array<any> }>({
    origin: [],
    view: [],
  });

  useFocusEffect(
    useCallback(() => {
      setSearch("");
      setFetching(true);
      fetch(URLChatCityAll)
        .then((data) => data.json())
        .then((data) => {
          setFetching(false);
          setList({
            origin: data,
            view: data,
          });
        });
    }, []),
  );

  const enterChat = (i: number) => {
    if (list.view[i].member.every((a: any) => a.id != userActive.id)) {
      Alert.alert(
        "Voulez vous rejoindre ce groupe",
        "Les communeautés est accessible a tout le monde, et tout le monde peuvent s'exprimer à condition de respecter les autres",
        [
          { text: "Non", style: "cancel" },
          {
            text: "Oui",
            onPress: () => {
              fetch(URLChatCityJoin(list.view[i].id))
                .then((a) => {
                  if (a.status == 200) {
                    router.navigate({
                      pathname: "/chatcity/chat",
                      params: { chatcity: JSON.stringify(list.view[i]) },
                    });
                  }
                })
                .catch((err) => Alert.alert("error", err.toString()));
            },
          },
        ],
      );
    } else {
      router.navigate({
        pathname: "/chatcity/chat",
        params: { chatcity: JSON.stringify(list.view[i]) },
      });
    }
  };

  const searchNow = (s: string) => {
    setSearch(s);
    setList((prev) => ({
      origin: prev.origin,
      view: prev.origin.filter((a) => a.name.includes(s)),
    }));
  };

  return (
    <View style={[styles.container, { backgroundColor: palete.grayWhite }]}>
      <Link href={"/chatcity/new"} asChild>
        <BtnOnlyText color="tint" foreColor="grayWhite" text="Nouveaux">
          <Ionicons name="add-sharp" size={20} color={palete.grayWhite} />
        </BtnOnlyText>
      </Link>
      <SearchInput
        value={search}
        setValue={searchNow}
        caption="Rechercher un communeauté"
      />
      <FlatList
        data={list.view}
        ListFooterComponent={() => {
          const isEmpty = !isFetching && list.view.length == 0;

          return isEmpty ? (
            <ThemedText
              variant="body3"
              color="grayMedium"
              style={styles.footerText}
            >
              Aucun groupe
            </ThemedText>
          ) : isFetching ? (
            <ActivityIndicator size={30} color={palete.grayBackground} />
          ) : null;
        }}
        renderItem={(item: any) => {
          return (
            <View>
              <ChatCityPresenter
                onPress={() => enterChat(item.index)}
                element={item.item}
              />
            </View>
          );
        }}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 15,
  },
  footerText: {
    padding: 20,
    textAlign: "center",
  },
});
