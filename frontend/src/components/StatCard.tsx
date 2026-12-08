
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  note: string;
  icon: LucideIcon;
  tone: "purple" | "blue" | "orange" | "green";
}

export default function StatCard({
  title, value, change, note, icon: Icon, tone
}: StatCardProps) {
  const negative = change.startsWith("-");

  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${tone}`}><Icon size={20} /></div>
      </div>

      <div className="stat-value">{value}</div>

      <div className="stat-footer">
        <span className={negative ? "negative" : "positive"}>
          {negative ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}
          {change}
        </span>
        <span>{note}</span>
      </div>
    </div>
  );
}
