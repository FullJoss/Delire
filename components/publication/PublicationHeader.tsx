import { DefaultPdp } from "@/constants/icons";
import { BaseUrl } from "@/constants/URLServer";
import { GhostUser } from "@/database/usersRepo";
import { Image, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import Row from "../container/Row";
import { Ionicons } from "@expo/vector-icons";
import useThemeColor from "@/hook/useThemeColor";

type Props = {
  author: any;
  date: string;
};

export default function PublicationHeader({ author, date }: Props) {
  const palete = useThemeColor();
  const userUsed = author ?? GhostUser;
  return (
    <Row px={15} gap={20}>
      <Image
        source={
          author?.imagePath
            ? { uri: `${BaseUrl}${author.imagePath}` }
            : DefaultPdp
        }
        style={styles.pdp}
      />
      <View>
        <ThemedText variant="subtitle1" color="grayDark">
          {userUsed.name}
        </ThemedText>
        <Row>
          <Ionicons name="calendar-outline" size={12} color={palete.grayDark} />
          <ThemedText variant="body3" color="grayDark">
            {new Date(date).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </ThemedText>
        </Row>
      </View>
    </Row>
  );
}

const styles = StyleSheet.create({
  pdp: {
    width: 35,
    height: 35,
    borderRadius: 30,
  },
});
