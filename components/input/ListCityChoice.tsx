import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, View, ViewStyle } from "react-native";
import ThemedText from "../ThemedText";

type Props = {
  city: any;
  setCity: any;
  list: Array<string>;
  setNameCity: any;
};

export default function ListCityChoice({
  city,
  setCity,
  list,
  setNameCity,
}: Props) {
  const palete = useThemeColor();
  return (
    <FlatList
      contentContainerStyle={{ gap: 8 }}
      data={list}
      renderItem={(item) => {
        const isChecked = item.index === city;

        return (
          <Pressable
            android_ripple={{ color: palete.grayLight }}
            style={[
              btnMap,
              {
                backgroundColor: isChecked
                  ? palete.grayBackground
                  : palete.grayWhite,
              },
            ]}
            key={item.index}
            onPress={() => {
              setNameCity(item.item);
              setCity(item.index);
            }}
          >
            {isChecked && (
              <Ionicons
                name="arrow-forward"
                size={24}
                color={isChecked ? palete.grayDark : palete.grayHidden}
              />
            )}
            <ThemedText
              variant="subtitle1"
              color={isChecked ? "grayDark" : "grayMedium"}
            >
              {item.item}
            </ThemedText>
            <View>
              <Ionicons
                name={
                  isChecked
                    ? "checkmark-circle-sharp"
                    : "checkmark-circle-outline"
                }
                size={24}
                color={isChecked ? palete.grayDark : palete.grayLight}
              />
            </View>
          </Pressable>
        );
      }}
    />
  );
}

const btnMap = {
  flexDirection: "row",
  paddingVertical: 8,
  paddingHorizontal: 20,
  gap: 10,
  borderRadius: 8,
  alignItems: "center",
} satisfies ViewStyle;
