import {
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  FileSearch,
  LayoutDashboard,
  MapPin,
  Radar,
  Route,
  Server,
  ShieldCheck,
  Smartphone,
  Truck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export const iconMap: Record<string, LucideIcon> = {
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  FileSearch,
  LayoutDashboard,
  MapPin,
  Radar,
  Route,
  Server,
  ShieldCheck,
  Smartphone,
  Truck,
  Wrench,
}

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Boxes
}
