import { Grid } from "@/components/Grid";
import { ItemProps } from "@/components/Item";

export type ExplorationName =
  | "woods"
  | "beach"
  | "marsh"
  | "mountain"
  | "volcano"
  | "toundra"
  | "desert"
  | "mines";

export function ExplorationsList() {
  const explorations = [
    { name: "woods", isLocked: false, isHidden: false },
    { name: "beach", isLocked: false, isHidden: false },
    { name: "marsh", isLocked: false, isHidden: true },
    { name: "mountain", isLocked: false, isHidden: false },
    { name: "volcano", isLocked: true, isHidden: false },
    { name: "toundra", isLocked: false, isHidden: false },
    { name: "desert", isLocked: false, isHidden: false },
    { name: "mines", isLocked: false, isHidden: false },
  ] satisfies ItemProps[];
  return <Grid items={explorations} />;
}
