import { DefaultPdp } from "@/constants/icons";
import { BaseUrl } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { Image, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import Row from "../container/Row";
import { Person } from "@/constants/TypeDTO";
type Props = {
  user: Person;
  comment?: string;
  date: Date;
};
export function CommentBox({ user, comment, date }: Props) {
  const palete = useThemeColor();

  const dateStr = new Date(date).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "2-digit",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    user && (
      <View style={styles.row}>
        <Image
          source={
            user.imagePath ? { uri: BaseUrl + user.imagePath } : DefaultPdp
          }
          style={[styles.pdp, { borderColor: palete.grayBackground }]}
        />
        <View style={{ maxWidth: "85%" }}>
          <View
            style={[styles.comment, { backgroundColor: palete.grayBackground }]}
          >
            <ThemedText variant="subtitle2" color="grayDark">
              @{user.name ?? "Unknown"}
            </ThemedText>
            <ThemedText variant="body1" color="grayDark">
              {comment}
            </ThemedText>
          </View>
          <ThemedText color="grayWhite">{dateStr}</ThemedText>
        </View>
      </View>
    )
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 4,
  },
  pdp: {
    width: 42,
    height: 42,
    borderWidth: 4,
    borderRadius: 30,
  },
  comment: {
    padding: 8,
    borderRadius: 4,
  },
});
