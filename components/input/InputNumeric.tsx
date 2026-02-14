import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useThemeColor from "@/hook/useThemeColor";
import ThemedText from "../ThemedText";
import Row from "../container/Row";

type Props = {
  placeholder: string;
  step?: number;
  value: string;
  setValue: any;
  full?: boolean;
  editable?: boolean;
};

export default function InputNumeric({
  placeholder,
  value,
  setValue,
  step = 1,
  full,
  editable = true,
}: Props) {
  const theme = useThemeColor();

  const onUp = () => {
    if (!editable) return;
    const n = parseFloat(value);
    if (Number.isNaN(n)) setValue(step);
    else setValue(n + step);
  };
  const onDown = () => {
    if (!editable) return;
    const n = parseFloat(value);
    if (Number.isNaN(n)) setValue(-step);
    else setValue(n - step);
  };

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
      }}
    >
      <Pressable
        onPress={onUp}
        style={[styles.btn, { backgroundColor: theme.greenBackground }]}
      >
        <Ionicons name="add" color={theme.grayWhite} size={18} />
      </Pressable>
      <Row
        spacebeetwen
        style={
          full
            ? [styles.inp, { backgroundColor: theme.grayBackground, flex: 1 }]
            : [styles.inp, { backgroundColor: theme.grayBackground }]
        }
      >
        <TextInput
          placeholder={placeholder}
          keyboardType="numeric"
          value={value.toString()}
          onChangeText={setValue}
          style={{
            flex: 1,
            color: editable ? theme.grayDark : theme.grayMedium,
          }}
          editable={editable}
        />

        <ThemedText variant="body1">Ar</ThemedText>
      </Row>

      <Pressable
        onPress={onDown}
        style={[styles.btn, { backgroundColor: theme.error }]}
      >
        <Ionicons name="remove" color={theme.grayWhite} size={18} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    padding: 8,
    borderRadius: 8,
  },
  inp: {
    paddingHorizontal: 20,
    borderRadius: 8,
  },
});
