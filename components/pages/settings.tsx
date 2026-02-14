import { URLAllUser } from "@/constants/URLServer";
import {
  idUserUsed,
  setIdUserUsed,
  setUserActive,
  userActive,
} from "@/hook/useUserActive";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import UserBox from "../userBox/UserBox";

export default function SettingsPage() {
  const [userSelected, setUserSelected]: any = useState(userActive);
  const [otherList, setOtherList]: any = useState([]);

  useEffect(() => {
    fetch(URLAllUser())
      .then((data) => data.json())
      .then((data) => {
        setOtherList(data.filter((a: any) => a.id != idUserUsed));
        setUserSelected(data.find((a: any) => a.id == idUserUsed));
      });
  }, []);

  const changeSelect = (user: { id: number; name: string }) => {
    const tempOther = [...otherList];
    tempOther.push(userSelected);
    tempOther.splice(
      tempOther.findIndex((a) => a.id == user.id),
      1
    );

    setIdUserUsed(user.id); // global save
    setUserActive(user as any); // global save
    setUserSelected(user);
    setOtherList(tempOther);
  };

  return (
    <View style={styles.container}>
      <ThemedText variant="subtitle1" color="tint">
        Selected user
      </ThemedText>
      <UserBox user={userSelected} />
      <ThemedText variant="subtitle1" color="tint">
        Other user
      </ThemedText>
      <FlatList
        data={otherList}
        contentContainerStyle={{ gap: 15 }}
        renderItem={(item) => {
          const user = item.item;
          return (
            <UserBox
              user={user}
              btnLabel="Select"
              handleClick={() => changeSelect(user)}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
    gap: 20,
  },
});
