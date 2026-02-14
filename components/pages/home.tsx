import { URLPost } from "@/constants/URLServer";
import { userActive } from "@/hook/useUserActive";
import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, Alert, FlatList, View } from "react-native";
import Publication from "../publication/Publication";
import useThemeColor from "@/hook/useThemeColor";
import { FlashList } from "@shopify/flash-list";
import { PostDTO } from "@/constants/TypeDTO";

export default function HomePage() {
  const [dataPost, setDataPost]: any = useState([]);
  const [page, setPage] = useState(0);
  const [finish, setFinish] = useState(false);
  const [isFetching, setFetching] = useState(false);

  const letsFetch = useCallback(() => {
    setFetching(true);
    fetch(URLPost(userActive.id, page, 20))
      .then((data) => data.json())
      .then((data) => {
        if (data.page.totalPages <= page) {
          setFinish(true);
        } else {
          setDataPost([...dataPost, ...data.content]);
          setPage(page + 1);
        }
      })
      .catch((reason) => {
        if (String(reason).includes("Network request failed")) {
          setFinish(true);
        }
        Alert.alert("Erreur", String(reason));
      })
      .finally(() => setFetching(false));
  }, [dataPost, userActive]);

  useFocusEffect(
    useCallback(() => {
      const timeStart = setTimeout(letsFetch, 200);
      return () => clearTimeout(timeStart);
    }, []),
  );

  const handleLoadMore = () => {
    if (isFetching || finish) return;
    letsFetch();
  };

  const renderItem = useCallback(
    ({ item }: { item: PostDTO }) => <Publication post={item} />,
    [],
  );

  const theme = useThemeColor();

  return (
    <View style={{ flex: 1 }}>
      {/* <FlatList
        pagingEnabled
        style={{ backgroundColor: theme.grayBackground }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ backgroundColor: "transparent" }}
        keyboardShouldPersistTaps="always"
        onEndReached={handleLoadMore}
        ListFooterComponent={
          isFetching ? <ActivityIndicator size={20} color={theme.tint} /> : null
        }
        data={dataPost}
        keyExtractor={(item) => item.id.toString()}
        renderItem={(item) => <Publication post={item.item} />}
      /> */}
      <FlashList
        // Props de comportement (identiques à FlatList)
        pagingEnabled
        data={dataPost}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
        style={{ flex: 1, backgroundColor: theme.grayBackground }}
        contentContainerStyle={{ backgroundColor: "transparent" }}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isFetching ? <ActivityIndicator size={20} color={theme.tint} /> : null
        }
      />
    </View>
  );
}
