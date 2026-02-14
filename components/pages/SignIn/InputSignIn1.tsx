import InputJText from "@/components/input/InputJText";
import ThemedText from "@/components/ThemedText";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

type Props = {
  name: string;
  tel: string;
  bio: string;

  setName: any;
  setTel: any;
  setBio: any;
};

export default function InputSignIn1({
  name,
  setName,
  tel,
  setTel,
  bio,
  setBio,
}: Props) {
  const palete = useThemeColor();

  return (
    <View style={{ gap: 12, flex: 1 }}>
      <View>
        <ThemedText color="tint" variant="subtitle3">
          Nom ou Pseudo
        </ThemedText>
        <ThemedText color="grayMedium" variant="body3">
          Tsy votery ny anarana tena izy raha matahotra track
        </ThemedText>
      </View>
      <InputJText value={name} onChangeText={setName} placeholder="Anonimosy">
        <Ionicons name="person-outline" size={18} color={palete.grayLight} />
      </InputJText>
      <View>
        <ThemedText color="tint" variant="subtitle3">
          Numéro {"("}facultatif{")"}
        </ThemedText>
        <ThemedText color="grayMedium" variant="body3">
          Afaka tsy asina raha matahotra track
        </ThemedText>
      </View>
      <InputJText
        value={tel}
        onChangeText={setTel}
        placeholder="+261 32 XXX XX"
      >
        <Ionicons name="call-outline" size={18} color={palete.grayLight} />
      </InputJText>
      <View>
        <ThemedText color="tint" variant="subtitle3">
          Bio
        </ThemedText>
        <ThemedText color="grayMedium" variant="body3">
          Teny kely hasehonao hoan'ny hafa
        </ThemedText>
      </View>
      <InputJText
        value={bio}
        onChangeText={setBio}
        placeholder="... Gasy miray hina"
      >
        <Ionicons name="chatbox-outline" size={18} color={palete.grayLight} />
      </InputJText>
    </View>
  );
}
