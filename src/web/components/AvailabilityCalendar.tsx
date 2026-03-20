import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ParteCasa } from "@/lib/supabase";
import { useApp } from "@/context/AppContext";

interface Props {
  parte: ParteCasa;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isInRange(date: Date, start: string, end: string) {
  const s = new Date(start + "T00:00:00");
  const e = new Date(end + "T00:00:00");
  return date >= s && date <= e;
}

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export function AvailabilityCalendar({ parte }: Props) {
  const { getAvailability, loadingReservas } = useApp();
  const { bookedRanges } = getAvailability(parte);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  // Build calendar grid
  const firstDay = new Date(viewYear, viewMonth, 1);
  const lastDay = new Date(viewYear, viewMonth + 1, 0);
  const startPad = firstDay.getDay(); // 0=Sun

  const days: (Date | null)[] = [
    ...Array(startPad).fill(null),
    ...Array.from({ length: lastDay.getDate() }, (_, i) => new Date(viewYear, viewMonth, i + 1)),
  ];

  const isBooked = (date: Date) =>
    bookedRanges.some((r) => isInRange(date, r.start, r.end));

  const isPast = (date: Date) => date < today;

  const isToday = (date: Date) => isSameDay(date, today);

  if (loadingReservas) {
    return (
      <div className="animate-pulse rounded-2xl bg-muted h-72 w-full" />
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={prevMonth}
          className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-semibold text-sm">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAYS.map((d) => (
          <div key={d} className="text-center text-xs text-muted-foreground font-medium py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-y-1">
        {days.map((date, idx) => {
          if (!date) return <div key={`pad-${idx}`} />;

          const booked = isBooked(date);
          const past = isPast(date);
          const todayFlag = isToday(date);

          return (
            <div key={date.toISOString()} className="flex items-center justify-center p-0.5">
              <div
                className={`
                  w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all
                  ${todayFlag ? "ring-2 ring-[#FF385C] ring-offset-1 ring-offset-card" : ""}
                  ${past ? "text-muted-foreground/40 cursor-not-allowed" : ""}
                  ${!past && booked ? "bg-[#FF385C]/15 text-[#FF385C] line-through decoration-[#FF385C]/60 cursor-not-allowed" : ""}
                  ${!past && !booked ? "text-foreground hover:bg-[#FF385C] hover:text-white cursor-pointer" : ""}
                `}
              >
                {date.getDate()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-3 h-3 rounded-full bg-[#FF385C]/20 border border-[#FF385C]/50" />
          Reservado
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-3 h-3 rounded-full bg-foreground/10" />
          Disponível
        </div>
      </div>
    </div>
  );
}
