import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  View,
} from "react-native";

type Props = {
  imageUri: string;
  isLoading?: boolean;
};

export default function ImageLoader({ imageUri, isLoading }: Props) {
  const palete = useThemeColor();
  return imageUri ? (
    <Pressable
      style={styles.imageContainer}
      onPress={() =>
        router.push(`/imageViewer?uri=${encodeURIComponent(imageUri)}`)
      }
    >
      <Image source={{ uri: imageUri }} style={styles.imagePreview} />
      <View style={styles.imageOverlay}>
        <Ionicons name="expand-outline" size={24} color="white" />
      </View>
    </Pressable>
  ) : (
    <View
      style={[
        styles.imageContainer,
        { alignItems: "center", justifyContent: "center" },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator size={30} color={palete.grayLight} />
      ) : (
        <Ionicons name="camera-sharp" size={60} color={palete.grayLight} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  imagePreview: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
    borderRadius: 8,
  },
  imageContainer: {
    width: "100%",
    height: 160,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
});
