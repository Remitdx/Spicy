import { ExplorationName } from "@/features/Explorations/Explorations";
import type { ImageSourcePropType } from "react-native";
import { Image, Pressable, StyleSheet } from "react-native";

export type ItemProps = {
  name: ExplorationName; //| CityPlaceName;
  isLocked: boolean;
  isHidden: boolean;
};

const images: Record<ExplorationName, ImageSourcePropType> = {
  woods: require("../../assets/images/woods.png"),
  beach: require("../../assets/images/beach.png"),
  marsh: require("../../assets/images/marsh.png"),
  mountain: require("../../assets/images/mountain.png"),
  volcano: require("../../assets/images/volcano.png"),
  toundra: require("../../assets/images/toundra.png"),
  desert: require("../../assets/images/desert.png"),
  mines: require("../../assets/images/mines.png"),
};

const imagesBW: Record<ExplorationName, ImageSourcePropType> = {
  woods: require("../../assets/images/woodsBW.png"),
  beach: require("../../assets/images/beachBW.png"),
  marsh: require("../../assets/images/marshBW.png"),
  mountain: require("../../assets/images/mountainBW.png"),
  volcano: require("../../assets/images/volcanoBW.png"),
  toundra: require("../../assets/images/toundraBW.png"),
  desert: require("../../assets/images/desertBW.png"),
  mines: require("../../assets/images/minesBW.png"),
};

export function Item({ name, isLocked, isHidden }: ItemProps) {
  if (isLocked) {
    return <Image style={styles.image} source={imagesBW[name]} />;
  }
  if (isHidden) {
    return (
      <Image
        style={styles.image}
        source={require(`../../assets/images/hidden.png`)}
      />
    );
  }
  return (
    <Pressable style={styles.row} onPress={() => console.log(name)}>
      <Image style={styles.image} source={images[name]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 0.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 150,
    aspectRatio: 335 / 445,
  },
});
