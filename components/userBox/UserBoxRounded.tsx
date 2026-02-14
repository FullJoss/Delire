import { Person } from "@/constants/TypeDTO";
import { BaseUrl } from "@/constants/URLServer";
import { Colors } from "@/constants/colors";
import { DefaultPdp } from "@/constants/icons";
import useThemeColor from "@/hook/useThemeColor";
import { Image, Pressable, PressableProps, View } from "react-native";

type Props = PressableProps & {
  user: Person;
  size?: number;
  color?: keyof (typeof Colors)["light"];
  online?: boolean;
};

export default function UserBoxRounded({
  user,
  color,
  size = 40,
  online,
  ...rest
}: Props) {
  const theme = useThemeColor();

  if (!user) return;

  return (
    <Pressable {...rest}>
      <Image
        source={user.imagePath ? { uri: BaseUrl + user.imagePath } : DefaultPdp}
        style={[
          { width: size, height: size, borderRadius: size },
          color && { borderColor: theme[color], borderWidth: 2 },
        ]}
      />
      {online && (
        <View
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: theme.tint2,
            position: "absolute",
            bottom: 0,
            right: 0,
            borderWidth: 2,
            borderColor: theme.grayWhite,
          }}
        ></View>
      )}
    </Pressable>
  );
}
