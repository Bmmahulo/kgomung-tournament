import { Badge } from "@/components/ui/badge";
import { Radio } from "lucide-react";

export function LiveBadge({ minute }: { minute?: number | null }) {
  return (
    <Badge variant="live" className="gap-1.5 px-2.5 py-1 text-xs uppercase tracking-wider font-extrabold">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
      </span>
      <span>LIVE {minute ? `${minute}'` : ""}</span>
    </Badge>
  );
}
