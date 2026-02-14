import { BaseUrl } from "@/constants/URLServer";
import useThemeColor from "@/hook/useThemeColor";
import { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  PressableProps,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import ThemedText from "../ThemedText";
import { ChatCity } from "@/constants/TypeDTO";

type Props = PressableProps & {
  element: ChatCity;
  style?: ViewStyle;
};

export default function ChatCityPresenter({ element, style, ...rest }: Props) {
  const [top3, setTop3] = useState([]);

  useEffect(() => {
    const top = [];
    for (let i = 0; i < element.member.length && i < 3; i++)
      top.push(element.member[i].imagePath);

    setTop3(top as any);
  }, []);

  const theme = useThemeColor();

  // Stocker le format string de la date d'element en format "dd/mm/yyyy hh:mm"
  const strDate = new Date(element.date).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Pressable
      style={[styles.container, { borderColor: theme.grayHidden }, style]}
      {...rest}
    >
      <ThemedText
        variant="body3"
        color="grayMedium"
        style={{ textAlign: "right" }}
      >
        crée le {strDate} par{" "}
        {element.member.find((a) => a.id == element.idCreator)?.name}
      </ThemedText>
      <Image
        source={{ uri: BaseUrl + element.urlImage }}
        style={styles.image}
      />
      <View style={{ alignItems: "baseline", gap: 5 }}>
        <ThemedText variant="subtitle0">{element.name}</ThemedText>
        <View style={styles.flexInfo}>
          <View style={[styles.imgTopContainer, { width: top3.length * 15 }]}>
            {top3.map((el, i) => (
              <Image
                key={i}
                source={{ uri: BaseUrl + el }}
                style={[styles.pdpTop, { left: i * 15 }]}
              />
            ))}
          </View>
          <ThemedText variant="body2" color="grayMedium">
            {element.member.length} membres
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    gap: 6,
    borderBottomWidth: 1,
  },
  flexInfo: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  image: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
    borderRadius: 8,
  },
  pdpTop: {
    position: "absolute",
    top: 0,
    width: 20,
    height: 20,
    resizeMode: "cover",
    borderRadius: 20,
  },
  imgTopContainer: {
    position: "relative",
    height: 20,
  },
});
