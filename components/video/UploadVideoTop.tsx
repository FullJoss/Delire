import { IconApp } from "@/constants/icons";
import { Image, StyleSheet, View } from "react-native";
import ThemedText from "../ThemedText";

export default function UploadVideoTop() {
  return (
    <View style={styles.flex}>
      <Image source={IconApp} style={styles.logo} />
      <View>
        <ThemedText variant="subtitle0">Nouvelle vidéo</ThemedText>
        <ThemedText variant="body3" color="grayLight">
          Ajuster votre vidéo à la bonne dimensions possible
        </ThemedText>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  flex: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 32,
    height: 32,
  },
});
