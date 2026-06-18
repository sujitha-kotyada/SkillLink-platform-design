import { Badge } from "./ui/badge";

interface StatusBadgeProps {
  status: "available" | "busy" | "offline";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    available: {
      label: "Available Now",
      className: "bg-secondary-light text-secondary border-secondary",
    },
    busy: {
      label: "Busy",
      className: "bg-warning/10 text-warning border-warning",
    },
    offline: {
      label: "Offline",
      className: "bg-muted text-muted-foreground border-border",
    },
  };

  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={config.className}>
      <span className="inline-block w-2 h-2 rounded-full bg-current mr-1.5" />
      {config.label}
    </Badge>
  );
}
