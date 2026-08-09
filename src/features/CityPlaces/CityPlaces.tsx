import { Grid } from "@/components/Grid";
import { ItemProps } from "@/components/Item";

export type CityPlaceName =
  | "place"
  | "church"
  | "library"
  | "forge"
  | "dojo"
  | "tavern";

export function CityPlacesList() {
  const cityPlaces = [
    { name: "place", isLocked: false, isHidden: false },
    { name: "church", isLocked: false, isHidden: false },
    { name: "library", isLocked: false, isHidden: false },
    { name: "forge", isLocked: false, isHidden: false },
    { name: "dojo", isLocked: false, isHidden: false },
    { name: "tavern", isLocked: false, isHidden: false },
  ] satisfies ItemProps[];
  return <Grid items={cityPlaces} />;
}
