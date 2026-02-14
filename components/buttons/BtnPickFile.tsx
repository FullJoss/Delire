import { Colors } from "@/constants/colors";
import { FilePick } from "@/constants/TypeDTO";
import useThemeColor from "@/hook/useThemeColor";
import * as DocumentPicker from "expo-document-picker";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  PressableProps,
  StyleSheet,
  ViewStyle,
} from "react-native";
import ThemedText from "../ThemedText";

type Props = PressableProps & {
  setFiles: React.Dispatch<React.SetStateAction<FilePick[]>>;
  children?: React.JSX.Element | React.JSX.Element[];
  title: string;
  foreColor?: keyof typeof Colors.light;
  bakcColor?: keyof typeof Colors.light;
  style?: ViewStyle;
};

export default function BtnPickFile({
  title,
  setFiles,
  children,
  foreColor,
  bakcColor,
  style,
  ...rest
}: Props) {
  const pickFile = async () => {
    try {
      // Ouvre le sélecteur de documents

      const res = await DocumentPicker.getDocumentAsync({
        type: "video/*",
        copyToCacheDirectory: true,
      });

      if (res.canceled) {
        return;
      }

      const allURI: FilePick[] = [];
      for (let file of res.assets) {
        let fileURI =
          Platform.OS === "android" && !file.uri.startsWith("file://")
            ? "file://" + file.uri
            : file.uri;

        allURI.push({
          name: file.name,
          uri: fileURI,
          type: file.mimeType ?? "image/png",
        });
      }

      setFiles(allURI);
    } catch (err: any) {
      Alert.alert("Erreur", err.message);
    }
  };

  const colors = useThemeColor();
  return (
    <Pressable
      {...rest}
      onPress={pickFile}
      style={[
        styles.container,
        style,
        { backgroundColor: bakcColor ?? colors.grayBackground },
      ]}
    >
      {children}
      <ThemedText
        style={[{ textAlign: "center" }, !children && { flex: 1 }]}
        variant="subtitle1"
        color={foreColor ?? "grayDark"}
      >
        {title}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,

    flexDirection: "row",
    gap: 15,
    alignItems: "center",
  },
});
