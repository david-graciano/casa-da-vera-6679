import { createContext, use, useState, useEffect, useCallback, type ReactNode } from "react";
import { supabase, type Photo, type Reserva, type GlobalConfig, type ParteCasa } from "@/lib/supabase";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Comodidade {
  id: string;
  label: string;
  icon: string;       // emoji ou nome de ícone
  ordem: number;
  created_at?: string;
}

interface AvailabilityInfo {
  bookedRanges: { start: string; end: string }[];
  nextAvailable: string | null;
}

interface AppState {
  photos: Photo[];
  reservasBaixo: Reserva[];
  reservasCima: Reserva[];
  globalConfig: GlobalConfig | null;
  comodidades: Comodidade[];

  loadingPhotos: boolean;
  loadingReservas: boolean;
  loadingConfig: boolean;
  loadingComodidades: boolean;
  error: string | null;

  getAvailability: (parte: ParteCasa) => AvailabilityInfo;
  isDateRangeAvailable: (parte: ParteCasa, start: Date, end: Date) => boolean;

  fetchPhotos: () => Promise<void>;
  fetchReservas: () => Promise<void>;
  fetchConfig: () => Promise<void>;
  fetchComodidades: () => Promise<void>;
  refreshAll: () => Promise<void>;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [reservasBaixo, setReservasBaixo] = useState<Reserva[]>([]);
  const [reservasCima, setReservasCima] = useState<Reserva[]>([]);
  const [globalConfig, setGlobalConfig] = useState<GlobalConfig | null>(null);
  const [comodidades, setComodidades] = useState<Comodidade[]>([]);

  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [loadingReservas, setLoadingReservas] = useState(false);
  const [loadingConfig, setLoadingConfig] = useState(false);
  const [loadingComodidades, setLoadingComodidades] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPhotos = useCallback(async () => {
    setLoadingPhotos(true);
    setError(null);
    try {
      const { data, error: err } = await supabase
        .from("photos")
        .select("*")
        .order("created_at", { ascending: true });
      if (err) throw err;
      setPhotos(data ?? []);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoadingPhotos(false);
    }
  }, []);

  const fetchReservas = useCallback(async () => {
    setLoadingReservas(true);
    setError(null);
    try {
      const today = new Date().toISOString().split("T")[0];
      const { data, error: err } = await supabase
        .from("reservas")
        .select("*")
        .eq("ativo", true)
        .gte("data_final", today)
        .order("data_inicial", { ascending: true });
      if (err) throw err;
      const all = (data ?? []) as Reserva[];
      setReservasBaixo(all.filter((r) => r.parte_casa === "baixo"));
      setReservasCima(all.filter((r) => r.parte_casa === "cima"));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoadingReservas(false);
    }
  }, []);

  const fetchConfig = useCallback(async () => {
    setLoadingConfig(true);
    try {
      const { data } = await supabase.from("global_config").select("*").single();
      setGlobalConfig(data ?? null);
    } catch {
      // optional
    } finally {
      setLoadingConfig(false);
    }
  }, []);

  const fetchComodidades = useCallback(async () => {
    setLoadingComodidades(true);
    try {
      const { data, error: err } = await supabase
        .from("comodidades")
        .select("*")
        .order("ordem", { ascending: true });
      if (err) throw err;
      setComodidades(data ?? []);
    } catch {
      setComodidades([]);
    } finally {
      setLoadingComodidades(false);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([fetchPhotos(), fetchReservas(), fetchConfig(), fetchComodidades()]);
  }, [fetchPhotos, fetchReservas, fetchConfig, fetchComodidades]);

  const getAvailability = useCallback(
    (parte: ParteCasa): AvailabilityInfo => {
      const reservas = parte === "baixo" ? reservasBaixo : reservasCima;
      const bookedRanges = reservas
        .filter((r) => r.data_inicial && r.data_final)
        .map((r) => ({ start: r.data_inicial!, end: r.data_final! }));

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const sorted = [...bookedRanges].sort((a, b) => a.start.localeCompare(b.start));
      let nextAvailable: string | null = today.toISOString().split("T")[0];

      for (const range of sorted) {
        const start = new Date(range.start + "T00:00:00");
        const end = new Date(range.end + "T00:00:00");
        const candidate = new Date(nextAvailable + "T00:00:00");
        if (candidate >= start && candidate <= end) {
          const after = new Date(end);
          after.setDate(after.getDate() + 1);
          nextAvailable = after.toISOString().split("T")[0];
        }
      }

      return { bookedRanges, nextAvailable };
    },
    [reservasBaixo, reservasCima]
  );

  const isDateRangeAvailable = useCallback(
    (parte: ParteCasa, start: Date, end: Date): boolean => {
      const { bookedRanges } = getAvailability(parte);
      return !bookedRanges.some((range) => {
        const s = new Date(range.start + "T00:00:00");
        const e = new Date(range.end + "T00:00:00");
        return start <= e && end >= s;
      });
    },
    [getAvailability]
  );

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  return (
    <AppContext
      value={{
        photos, reservasBaixo, reservasCima, globalConfig, comodidades,
        loadingPhotos, loadingReservas, loadingConfig, loadingComodidades,
        error,
        getAvailability, isDateRangeAvailable,
        fetchPhotos, fetchReservas, fetchConfig, fetchComodidades, refreshAll,
      }}
    >
      {children}
    </AppContext>
  );
}

export function useApp() {
  const ctx = use(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
