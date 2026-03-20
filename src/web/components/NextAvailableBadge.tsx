import { CalendarCheck } from "lucide-react";
import type { ParteCasa } from "@/lib/supabase";
import { useApp } from "@/context/AppContext";

interface Props {
  parte: ParteCasa;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function NextAvailableBadge({ parte }: Props) {
  const { getAvailability, loadingReservas } = useApp();

  if (loadingReservas) {
    return <div className="animate-pulse h-8 w-52 rounded-full bg-muted" />;
  }

  const { nextAvailable } = getAvailability(parte);

  const today = new Date().toISOString().split("T")[0];
  const isAvailableToday = nextAvailable === today;

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
      <CalendarCheck size={15} />
      {isAvailableToday
        ? "Disponível hoje!"
        : nextAvailable
        ? `Próxima data: ${formatDate(nextAvailable)}`
        : "Sem disponibilidade"}
    </div>
  );
}
