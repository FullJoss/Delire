import useThemeColor from "@/hook/useThemeColor";
import { Button, StyleSheet, TextInput, View } from "react-native";
import ThemedText from "../ThemedText";

export default function ProfilePage() {
  const color = useThemeColor();

  return (
    <View style={styles.container}>
      <ThemedText variant="subtitle1" color="tint" style={styles.title}>
        Create new user
      </ThemedText>
      <ThemedText color="grayMedium">Your name</ThemedText>
      <TextInput placeholder="Rakoto be" style={styles.inputText} />
      <ThemedText color="grayMedium">Your phone number</ThemedText>
      <TextInput
        style={styles.inputText}
        placeholder="+261 ..."
        keyboardType="number-pad"
      />
      <View style={styles.btnPlacement}>
        <Button title="Save" color={color.tint} />
        <Button title="Cancel" color={color.grayLight} />
      </View>
      <View></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    gap: 11,
  },
  title: {
    alignSelf: "center",
  },
  inputText: {
    marginVertical: 0,
    marginHorizontal: 10,
    padding: 0,
    paddingBottom: 5,
    borderBottomColor: "#cfcfcf",
    borderBottomWidth: 1,
  },
  btnPlacement: {
    gap: 10,
  },
});
