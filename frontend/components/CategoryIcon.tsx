import { Footprints, Glasses, Heart, MoreHorizontal, Shirt, ShoppingBag, Sparkles, Watch } from "lucide-react";

const icons = {
  watch: Watch,
  bag: ShoppingBag,
  sparkles: Sparkles,
  shirt: Shirt,
  glasses: Glasses,
  footprints: Footprints,
  heart: Heart,
  more: MoreHorizontal,
};

export default function CategoryIcon({ name, size = 24 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] ?? MoreHorizontal;
  return <Icon size={size} />;
}
