import { ScrollView, StyleSheet } from "react-native";
import { Item, ItemProps } from "./Item";

type GridItems = { items: ItemProps[] };

export function Grid({ items }: GridItems) {
  return (
    <ScrollView>
      {items.map((item) => (
        <Item
          name={item.name}
          isLocked={item.isLocked}
          isHidden={item.isHidden}
        ></Item>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
