import {
  AppWindow,
  Briefcase,
  Cpu,
  HardDrive,
  Laptop,
  MoreHorizontal,
  Network,
  Printer,
  Radio,
  Server,
  Store,
  Tag,
  Video,
  Zap,
} from "lucide-react";

const icons = {
  computer: Laptop,
  scanners_printers: Printer,
  conferencing: Video,
  networking: Network,
  servers_workstations: Server,
  pos_signage: Store,
  software: AppWindow,
  power_management: Zap,
  electronics: Cpu,
  office_solutions: Briefcase,
  data_storage: HardDrive,
  radio: Radio,
  brands: Tag,
};

export default function CategoryIcon({
  name,
  size = 24,
  className,
}: {
  name: string;
  size?: number;
  className: string;
}) {
  const Icon = icons[name as keyof typeof icons] ?? MoreHorizontal;
  return <Icon size={size} />;
}
