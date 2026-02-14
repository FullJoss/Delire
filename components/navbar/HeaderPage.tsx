import { IconApp } from "@/constants/icons";
import { BaseUrl } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { userActive } from "@/hook/useUserActive";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import ThemedText from "../ThemedText";
import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import Row from "../container/Row";

export default function HeaderPage() {
  const palete = useThemeColor();
  const [user, setUser] = useState(userActive);

  useFocusEffect(
    useCallback(() => {
      setUser(userActive);
    }, []),
  );

  return (
    <Row px={20} py={10} gap={20} spacebeetwen>
      <Row gap={10}>
        <Image source={IconApp} style={{ width: 34, height: 34 }} />
        <View>
          <Row>
            <ThemedText variant="subtitle1" color="tint">
              Z
            </ThemedText>
            <Text style={{ fontSize: 14, lineHeight: 16, fontWeight: "bold" }}>
              Socialy
            </Text>
          </Row>
          <ThemedText variant="body3" color="grayMedium">
            natolotr'i Full Joss
          </ThemedText>
        </View>
      </Row>
      <Row gap={10}>
        <Pressable
          onPress={() => router.navigate("/shopReels")}
          style={[styles.btnSearch, { backgroundColor: palete.grayBackground }]}
        >
          <Ionicons name="cart-outline" color={palete.grayDark} size={20} />
        </Pressable>
        <Pressable
          style={[styles.btnSearch, { backgroundColor: palete.grayBackground }]}
        >
          <Ionicons name="search" color={palete.grayDark} size={20} />
        </Pressable>
        <Link
          href={"/profile/profilePrincipal"}
          style={[styles.btnSearch, { backgroundColor: palete.grayBackground }]}
          asChild
        >
          <Pressable>
            <Image
              source={{ uri: BaseUrl + user.imagePath }}
              style={[styles.pdp, { borderColor: palete.grayHidden }]}
            />
          </Pressable>
        </Link>
      </Row>
    </Row>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 8,
    borderBottomWidth: 1,
  },
  btnSearch: {
    width: 36,
    height: 36,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  pdp: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
  },
});
