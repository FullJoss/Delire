import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import ThemedText from "../ThemedText";

type Props = {
  caption?: string;
  value: string;
  setValue: any;
};

export default function SearchInput({ caption, value, setValue }: Props) {
  const palete = useThemeColor();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: palete.grayBackground },
        caption && { marginTop: 20 },
      ]}
    >
      {caption && (
        <ThemedText style={styles.caption} variant="caption" color="grayMedium">
          {caption}
        </ThemedText>
      )}
      <TextInput
        value={value}
        onChangeText={setValue}
        style={{ flex: 1 }}
        placeholder="Search something ..."
      />
      <Pressable style={{ padding: 5 }}>
        <Ionicons name="search-outline" color={palete.grayDark} size={20} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flex: 1,
  },
  container: {
    height: 40,
    width: "100%",
    borderRadius: 12,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  caption: {
    position: "absolute",
    top: -15,
    left: 10,
  },
});
