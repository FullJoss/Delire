import {
  URLActionFollow,
  URLActionUnfollow,
  URLFollowers,
  URLFollowing,
  URLOtherUser,
} from "@/constants/URLServer";
import { GhostUser } from "@/database/usersRepo";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Alert, ScrollView, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import UserBox from "../userBox/UserBox";
import { userActive } from "@/hook/useUserActive";
import DivTrans from "../container/DivTrans";

export default function FollowPage() {
  // variable
  const [followingList, setFollowingList]: any = useState([]);
  const [folowersList, setFollowersList]: any = useState([]);
  const [otherList, setOtherList]: any = useState([]);

  useFocusEffect(
    useCallback(() => {
      const letsFetch = () => {
        fetch(URLFollowers(userActive.id))
          .then((data) => data.json())
          .then((data) => setFollowersList(data));
        fetch(URLFollowing(userActive.id))
          .then((data) => data.json())
          .then((data) => setFollowingList(data));
        fetch(URLOtherUser(userActive.id))
          .then((data) => data.json())
          .then((data) => setOtherList(data));
      };

      letsFetch();
    }, [])
  );

  // fonction
  const handleFollow = (user: any) => {
    fetch(URLActionFollow(userActive.id, user.id)).catch((err) =>
      Alert.alert("Error :" + err)
    );
    const tempFollowing = [...followingList];
    const tempOther = [...otherList];

    tempFollowing.push(user);
    tempOther.splice(
      tempOther.findIndex((a) => Object.is(a, user)),
      1
    );

    setFollowingList(tempFollowing);
    setOtherList(tempOther);
  };
  const handleUnFollow = (user: any) => {
    fetch(URLActionUnfollow(userActive.id, user.id));

    const tempFollowing = [...followingList];
    const tempOther = [...otherList];

    user && tempOther.push(user);
    tempFollowing?.splice(
      tempFollowing.findIndex((a) => Object.is(a, user)),
      1
    );

    setOtherList(tempOther);
    setFollowingList(tempFollowing);
  };

  const theme = useThemeColor();

  // JSX
  return (
    <DivTrans>
      <ScrollView style={{ flex: 1 }}>
        <ThemedText variant="subtitle0" color="grayLight">
          Ceux qui vous suivent
        </ThemedText>
        <View style={styles.listGap}>
          {folowersList.length ? (
            folowersList.map((item: any) => (
              <UserBox key={item.id} user={item ?? GhostUser} />
            ))
          ) : (
            <ThemedText>Aucune</ThemedText>
          )}
        </View>
        <ThemedText variant="subtitle0" color="grayLight">
          Ceux que vous suivez
        </ThemedText>
        <View style={styles.listGap}>
          {followingList.map((item: any) => {
            const user = item ?? GhostUser;
            return (
              <UserBox
                key={item.id}
                user={user}
                btnLabel="Suivi(e)"
                handleClick={() => handleUnFollow(user)}
              >
                <Ionicons
                  name="checkmark-circle-sharp"
                  size={15}
                  color={theme.tint}
                />
              </UserBox>
            );
          })}
        </View>
        <ThemedText variant="subtitle1" color="grayLight">
          Les autres
        </ThemedText>
        <View style={styles.listGap}>
          {otherList.map((item: any) => {
            const user = item ?? GhostUser;
            return (
              <UserBox
                key={item.id}
                user={user}
                btnLabel="Suivre"
                backColor="darkTrans"
                handleClick={() => handleFollow(user)}
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={15}
                  color={theme.tint}
                />
              </UserBox>
            );
          })}
        </View>
      </ScrollView>
    </DivTrans>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    flex: 1,
  },
  listGap: {
    gap: 12,
    marginVertical: 10,
  },
});
