import type { CSSProperties } from "react";
import { Icons } from "@/lib/icons";

// Licensed Microsoft Fluent Emoji 3D illustrations, packed into one transparent WebP.
// CSS animates the image only on interaction; no canvas or animation runtime.
const names = ["percent", "cake", "fileJson", "lockKeyhole", "fingerprint", "fileUser", "listChecks", "ruler", "palette", "code", "qrCode", "textCursor", "database", "listOrdered", "heartPulse", "badgePercent", "receipt", "shieldCheck", "fileCode", "alphabetize", "binary", "clock", "squareStack", "paintbrush", "hash", "fileSearch", "mailPlus", "contact", "banknote", "graduationCap", "timer", "stickyNote", "link", "contrast", "newspaper", "movies", "tv", "comics", "tool", "files", "imagePlus", "fileImage", "scissors", "search", "grid", "support"] as const;
const grid = new Map<string, number>(names.map((name, index) => [name, index]));
const columns = 8, rows = Math.ceil(names.length / columns);
export default function DimensionalIcon({name, className = ""}: {name: string; className?: string}) {
  const index = grid.get(name);
  if (index === undefined) {
    const Icon = Icons[name as keyof typeof Icons] || Icons.tool;
    return <span aria-hidden="true" className={"dim-icon-fallback " + className}><Icon className="w-full h-full" /></span>;
  }
  const style = {
    "--icon-x": ((index % columns) / (columns - 1) * 100) + "%",
    "--icon-y": (Math.floor(index / columns) / (rows - 1) * 100) + "%",
    "--icon-cols": columns,
    "--icon-rows": rows,
  } as CSSProperties;
  return <span aria-hidden="true" className={"dim-icon " + className} style={style} data-dimensional-icon={name}/>;
}
