import type { ElementType } from "react";
import {
  Smartphone,
  Laptop,
  Monitor,
  Tablet,
  Watch,
  Headphones,
  Camera,
  Tv,
  Refrigerator,
  Gamepad2,
  Shirt,
  Cpu,
} from "lucide-react";
import type { CategoryIconKey } from "@/types/product.types";

export const CATEGORY_ICONS: Record<CategoryIconKey, ElementType> = {
  smartphone: Smartphone,
  laptop: Laptop,
  monitor: Monitor,
  tablet: Tablet,
  watch: Watch,
  headphones: Headphones,
  camera: Camera,
  tv: Tv,
  refrigerator: Refrigerator,
  gamepad: Gamepad2,
  shirt: Shirt,
  cpu: Cpu,
};
