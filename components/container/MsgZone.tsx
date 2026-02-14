import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Keyboard,
  StyleSheet,
  View,
} from "react-native";
import MessagePresenter from "../city/MessagePresenter";
import InputChatBox from "../userBox/InputChatBox";
import { Client } from "@stomp/stompjs";
import { userActive } from "@/hook/useUserActive";
import { getCookie } from "@/hook/useCookie";
import { URLImage } from "@/constants/URLServer";
import { MessageDTO, Person } from "@/constants/TypeDTO";
import useThemeColor from "@/hook/useThemeColor";

type Props = {
  liste: MessageDTO[];
  member: Person[];
  ws: Client | null;
  imageMsg: string | null;
  setImageMsg: any;
  onMore: () => void;
  launchReq: (url: string | null, msg: string) => void;
  sent: boolean;
  onlineTime: Date;
};

export default function MsgZone({
  ws,
  liste,
  onMore,
  launchReq,
  member,
  imageMsg,
  setImageMsg,
  sent,
  onlineTime,
}: Props) {
  const { height } = Dimensions.get("window");
  const [maxH, setMaxH] = useState<number | null>(null);
  const [msg, setMsg] = useState("");
  const theme = useThemeColor();

  const sendMsg = () => {
    if (ws == null || !ws.connected) {
      Alert.alert("En attente de connexion");
      return;
    }

    if (imageMsg) {
      const imageFormData = new FormData();
      imageFormData.append("id", userActive.id.toString());
      imageFormData.append("cookie", getCookie());
      imageFormData.append("image", {
        uri: imageMsg,
        name: "a.png",
        type: "image/png",
      } as any);

      fetch(URLImage(), {
        method: "post",
        body: imageFormData,
      })
        .then((url) => url.text())
        .then((url) => {
          launchReq(url, msg);
        })
        .catch((err) => Alert.alert(err));
    } else launchReq(null, msg);
    cleanInp();
  };

  const cleanInp = useCallback(() => {
    setImageMsg(null);
    setMsg("");
    Keyboard.dismiss();
  }, []);

  const isDelivered = (msgDate: Date, i: number) => {
    const timeElapsed =
      new Date(onlineTime).getTime() - new Date(msgDate).getTime();

    const r = timeElapsed < 0 ? false : true;

    return r;
  };

  return (
    <View style={[styles.container, { maxHeight: maxH ? maxH : null }]}>
      <FlatList
        style={{
          backgroundColor: theme.grayWhite,
        }}
        inverted={true}
        keyboardShouldPersistTaps="handled"
        data={liste}
        onStartReached={onMore}
        contentContainerStyle={styles.contentStyleMsg}
        renderItem={(item: any) => (
          <MessagePresenter
            item={item.item}
            authorList={member}
            index={item.index}
            delivered={isDelivered(item.item.date, item.index)}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        ListFooterComponent={
          sent ? <ActivityIndicator size={20} color={theme.tint} /> : null
        }
      />
      <InputChatBox
        handleKeyAppear={(e: number) => setMaxH(height - e - 60)}
        handleKeyDisappear={() => setMaxH(null)}
        msg={msg}
        setMsg={setMsg}
        handleClick={sendMsg}
        handleClean={cleanInp}
        imgUri={imageMsg}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10,
    gap: 10,
    borderBottomWidth: 1,
  },
  msg: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    maxWidth: "70%",
  },
  msgLeft: {
    alignSelf: "flex-start",
  },
  msgRight: {
    alignSelf: "flex-end",
  },
  photoGroup: {
    width: 40,
    height: 40,
    borderRadius: 50,
    resizeMode: "cover",
  },
  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
  contentStyleMsg: {
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
});
