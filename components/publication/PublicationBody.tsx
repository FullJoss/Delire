import { BaseUrl } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { Image, Pressable, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";
import { router } from "expo-router";

type Props = {
  image: string;
  label: string;
  title: string;
};

export default function PublicationBody({ label, image, title }: Props) {
  const theme = useThemeColor();
  return (
    <View style={styles.content}>
      {title && title.trim() && (
        <ThemedText
          color="grayDark"
          variant="subtitle0"
          style={[styles.title, { borderBottomColor: theme.grayDark }]}
        >
          ► {title}
        </ThemedText>
      )}
      <ThemedText variant="body1" color="grayDark" style={styles.label}>
        {label}
      </ThemedText>
      {image && (
        <Pressable
          style={{ flex: 1, paddingHorizontal: 15 }}
          onPress={() =>
            router.push(
              `/imageViewer?uri=${encodeURIComponent(BaseUrl + image)}`
            )
          }
        >
          <Image
            source={{ uri: `${BaseUrl}${image}` }}
            style={styles.imagePost}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 10,
  },
  title: {
    paddingHorizontal: 15,
  },
  label: {
    paddingHorizontal: 15,
  },
  imagePost: {
    flex: 1,
    width: "100%",
    alignSelf: "center",
    resizeMode: "cover",
    borderRadius: 12,
  },
});
