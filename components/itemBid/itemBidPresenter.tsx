import { Dimensions, Image, View } from "react-native";
import ThemedText from "../ThemedText";
import Row from "../container/Row";
import { IconApp } from "@/constants/icons";
import { ItemBidDTO } from "@/constants/TypeDTO";
import { BaseUrl } from "@/constants/URLServer";

type Props = {
  item: ItemBidDTO;
};

const { width } = Dimensions.get("window");

export default function ItemBidPresenter({ item }: Props) {
  return (
    <Row gap={15} px={18} py={10} style={{ width: width - 104 - 20 }}>
      <Image
        style={{
          width: 40,
          height: 40,
          resizeMode: "cover",
        }}
        source={
          item.urlImg.length < 1 ? IconApp : { uri: BaseUrl + item.urlImg[0] }
        }
      ></Image>
      <View>
        <ThemedText variant="subtitle2">{item.name}</ThemedText>
        <ThemedText color="grayMedium">{item.description}</ThemedText>
      </View>
    </Row>
  );
}
