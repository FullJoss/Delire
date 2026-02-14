import useThemeColor from "@/hook/useThemeColor";
import { Dimensions, StatusBar, StyleSheet, View } from "react-native";
import PublicationBody from "./PublicationBody";
import PublicationFooter from "./PublicationFooter";
import PublicationHeader from "./PublicationHeader";
import { PostDTO } from "@/constants/TypeDTO";

type Props = {
  post: PostDTO;
};

export default function Publication({ post }: Props) {
  const STATUSBAR_H = StatusBar.currentHeight || 0;
  const { height } = Dimensions.get("window");
  const theme = useThemeColor();
  return (
    <View
      style={[
        styles.container,
        {
          height: height - STATUSBAR_H - 116,
          backgroundColor: theme.grayWhite,
        },
      ]}
    >
      <PublicationHeader author={post.author} date={post.date} />
      <PublicationBody
        title={post.title}
        label={post.content}
        image={post.imagePath}
      />
      <PublicationFooter post={post} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingVertical: 10,
    gap: 10,
  },
});
