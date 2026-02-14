import InputJText from "@/components/input/InputJText";
import ThemedText from "@/components/ThemedText";
import useThemeColor from "@/hook/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { View } from "react-native";

type Props = {
  pswd: string;
  setPswd: any;
};

export default function InputSignIn2({ pswd, setPswd }: Props) {
  const palete = useThemeColor();

  const [verifyPswd, setVerifyPswd] = useState("");

  return (
    <View style={{ gap: 12, flex: 1 }}>
      <ThemedText color="tint" variant="subtitle3">
        Mot de passe
      </ThemedText>
      <InputJText
        secureTextEntry={true}
        textContentType="password"
        value={pswd}
        onChangeText={setPswd}
        placeholder="****"
      >
        <Ionicons
          name="lock-closed-outline"
          size={18}
          color={palete.grayLight}
        />
      </InputJText>
      <ThemedText color="tint" variant="subtitle3">
        Confirmer le mot de passe
      </ThemedText>
      <InputJText
        secureTextEntry={true}
        textContentType="password"
        value={verifyPswd}
        onChangeText={setVerifyPswd}
        placeholder="****"
      >
        <Ionicons name="key-outline" size={18} color={palete.grayLight} />
      </InputJText>
    </View>
  );
}
