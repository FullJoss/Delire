import { StyleSheet, View } from "react-native";
import BtnComment from "../buttons/BtnComment";
import BtnLike from "../buttons/BtnLike";
import ThemedText from "../ThemedText";
import Row from "../container/Row";

type Props = {
  post: any;
};

export default function PublicationFooter({ post }: Props) {
  return (
    <Row px={15} spacebeetwen>
      <Row gap={15}>
        <BtnLike
          idPost={post.id}
          likeCount={post.likeCount}
          youLikeThis={post.likedByUser}
        />
        <BtnComment post={post} />
      </Row>
      <View style={{ justifyContent: "space-around" }}>
        <ThemedText color="grayDark" variant="body2">
          {post.likeCount} j'aime
        </ThemedText>
        <ThemedText color="grayDark" variant="body2">
          {post.commentCount} comms
        </ThemedText>
      </View>
    </Row>
  );
}

const styles = StyleSheet.create({});
