import { Colors } from "@/constants/colors";
import useThemeColor from "@/hook/useThemeColor";
import { StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import UserBoxRounded from "./UserBoxRounded";
import BtnPickImgRect from "../buttons/BtnPickImgRect";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import BtnBack from "../buttons/BtnBack";

type Props = {
  color?: keyof (typeof Colors)["light"];
  litleColor?: keyof (typeof Colors)["light"];
  backColor?: keyof (typeof Colors)["light"];
  user: any;
  setterImage: any;
  online: boolean;
  onlineTime: Date;
};

function HeadChatBox({
  color,
  litleColor,
  backColor,
  user,
  setterImage,
  online,
  onlineTime,
}: Props) {
  const theme = useThemeColor();

  const [strDateElapsed, setStrDateElapsed] = useState("");

  useFocusEffect(
    useCallback(() => {
      const dateLastOnlineElapsedMinutes = Math.max(
        Math.floor(
          (new Date().getTime() - new Date(onlineTime).getTime()) / (1000 * 60),
        ),
        1,
      );
      const dateLastOnlineElapsedHours =
        dateLastOnlineElapsedMinutes >= 60
          ? Math.floor(dateLastOnlineElapsedMinutes / 60)
          : 0;
      const dateLastOnlineElapsedDays =
        dateLastOnlineElapsedHours >= 24
          ? Math.floor(dateLastOnlineElapsedHours / 24)
          : 0;

      const strDate =
        dateLastOnlineElapsedDays < 1
          ? dateLastOnlineElapsedHours < 1
            ? `${dateLastOnlineElapsedMinutes} mn`
            : `${dateLastOnlineElapsedHours} h`
          : `${dateLastOnlineElapsedDays} j`;

      setStrDateElapsed(strDate);
    }, [6000]),
  );

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: backColor ? theme[backColor] : "transparent",
        },
      ]}
    >
      <View style={styles.boxCenter}>
        <BtnBack />
        <UserBoxRounded size={35} user={user} online={online} />
        <View style={{ marginLeft: 10 }}>
          <ThemedText color={color ?? "grayDark"} variant="subtitle1">
            {user.name}
          </ThemedText>
          <ThemedText color={litleColor ?? "grayMedium"} variant="body3">
            {online ? "En ligne" : `Connecté il y a ${strDateElapsed}`}
          </ThemedText>
        </View>
      </View>
      <BtnPickImgRect
        color="grayWhite"
        backColor="grayDark"
        borderColor="grayWhite"
        setterUrl={setterImage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 48,
    paddingRight: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    zIndex: 100,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  boxCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 10,
  },
});

export default React.memo(HeadChatBox);
