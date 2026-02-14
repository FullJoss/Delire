import { Colors } from "@/constants/colors";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Alert, Pressable, StyleSheet, ViewStyle } from "react-native";

type Props = {
  setterUrl: any;
  setterPhoto?: any;
  setLoading?: any;
  style?: ViewStyle;
  color?: keyof (typeof Colors)["light"];
  backColor?: keyof (typeof Colors)["light"];
  borderColor?: keyof (typeof Colors)["light"];
};
export default function BtnPickImgRect({
  setterUrl,
  color,
  backColor,
  borderColor,
  setLoading,
  style,
}: Props) {
  const theme = useThemeColor();

  // Function
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") return Alert.alert("Permission refusé");

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
      allowsEditing: true,
      base64: false,
    });

    if (!result.canceled) {
      setLoading && setLoading(true);

      const asset = result.assets[0];
      const originalUri = asset.uri;
      const origW = asset.width;
      const origH = asset.height;

      // Redimensionnement proportionnel : le plus grand côté à 1080px, l'autre calculé pour garder le ratio
      let actions: { resize: { width: number; height: number } }[] = [];
      if (origW && origH && (origW > 1080 || origH > 1080)) {
        let newW = origW;
        let newH = origH;
        if (origW >= origH) {
          newW = 1080;
          newH = Math.round((origH / origW) * 1080);
        } else {
          newH = 1080;
          newW = Math.round((origW / origH) * 1080);
        }
        actions = [{ resize: { width: newW, height: newH } }];
      }

      try {
        const ImageManipulator: any = await import("expo-image-manipulator");
        const hasWebp =
          !!ImageManipulator.SaveFormat &&
          ImageManipulator.SaveFormat.WEBP != null;
        const format = hasWebp
          ? ImageManipulator.SaveFormat.WEBP
          : ImageManipulator.SaveFormat?.JPEG ?? 0;
        const compressQuality = 0.8;

        const manipulated = await ImageManipulator.manipulateAsync(
          originalUri,
          actions,
          { compress: compressQuality, format, base64: false }
        );
        setterUrl(manipulated.uri);
      } catch (err) {
        Alert.alert(
          "Erreur Webp",
          "expo-image-manipulator not available or conversion failed:" +
            String(err)
        );
        setterUrl(originalUri);
      } finally {
        setLoading && setLoading(false);
      }
    }
  };

  return (
    <Pressable
      style={[
        style,
        styles.container,
        {
          backgroundColor: theme[backColor ?? "grayBackground"],
          borderColor: theme[borderColor ?? "grayHidden"],
        },
      ]}
      onPress={pickImage}
    >
      <Ionicons
        name="image-outline"
        size={24}
        color={theme[color ?? "grayDark"]}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
  },
  image: {
    width: 18,
    height: 15,
    resizeMode: "contain",
  },
});
