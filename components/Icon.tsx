import { ClipboardCheck, FileCheck, FileText, Gauge, History, Landmark, Repeat, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
const map: Record<string, LucideIcon> = { ClipboardCheck, FileCheck, FileText, Gauge, History, Landmark, Repeat, ShieldCheck, Wrench };
export function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const C = map[name] ?? ShieldCheck;
  return <C aria-hidden="true" className={className} strokeWidth={1.7} />;
}
