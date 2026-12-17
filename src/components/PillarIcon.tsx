import {
  Droplets,
  GraduationCap,
  Music,
  Sprout,
  Wrench,
} from "lucide-react";
import type { PillarIconName } from "@/data/pillars";

export function PillarIcon({
  name,
  className = "w-5 h-5",
}: {
  name: PillarIconName;
  className?: string;
}) {
  switch (name) {
    case "sprout":
      return <Sprout className={className} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={className} aria-hidden="true" />;
    case "graduation-cap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "music":
      return <Music className={className} aria-hidden="true" />;
  }
}
