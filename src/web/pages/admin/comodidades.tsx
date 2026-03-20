import { useState } from "react";
import { Plus, Trash2, GripVertical, RefreshCw, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useApp, type Comodidade } from "@/context/AppContext";
import { Skeleton } from "@/components/ui/skeleton";

// ─── Biblioteca de ícones disponíveis ─────────────────────────────────────────
const ICON_LIBRARY: { emoji: string; label: string }[] = [
  // Conforto
  { emoji: "❄️", label: "Ar-condicionado" },
  { emoji: "🌡️", label: "Aquecimento" },
  { emoji: "💨", label: "Ventilador" },
  // Piscina / Lazer
  { emoji: "🏊", label: "Piscina" },
  { emoji: "🛁", label: "Banheira" },
  { emoji: "🧖", label: "Sauna" },
  { emoji: "🎮", label: "Jogos" },
  { emoji: "🎱", label: "Sinuca" },
  { emoji: "🏓", label: "Ping-Pong" },
  { emoji: "🏋️", label: "Academia" },
  { emoji: "🌿", label: "Jardim" },
  { emoji: "🪴", label: "Área verde" },
  { emoji: "🔥", label: "Churrasqueira" },
  { emoji: "🏕️", label: "Área externa" },
  // Cozinha
  { emoji: "🍳", label: "Cozinha equipada" },
  { emoji: "☕", label: "Cafeteira" },
  { emoji: "🧇", label: "Micro-ondas" },
  { emoji: "🍽️", label: "Utensílios" },
  { emoji: "🧊", label: "Freezer" },
  { emoji: "🫖", label: "Chaleira" },
  // Tecnologia
  { emoji: "📶", label: "Wi-Fi" },
  { emoji: "📺", label: "TV" },
  { emoji: "🎵", label: "Som ambiente" },
  { emoji: "📡", label: "TV a cabo" },
  { emoji: "🔌", label: "Tomadas USB" },
  // Serviços
  { emoji: "🅿️", label: "Estacionamento" },
  { emoji: "🚗", label: "Garagem" },
  { emoji: "🏠", label: "Entrada privativa" },
  { emoji: "🔑", label: "Cofre" },
  { emoji: "🛡️", label: "Segurança" },
  { emoji: "📷", label: "Câmeras" },
  { emoji: "🧹", label: "Limpeza" },
  { emoji: "🧺", label: "Lavanderia" },
  { emoji: "🪥", label: "Itens de higiene" },
  // Outros
  { emoji: "🐾", label: "Pet friendly" },
  { emoji: "♿", label: "Acessibilidade" },
  { emoji: "🚿", label: "Chuveiro" },
  { emoji: "🛏️", label: "Roupa de cama" },
  { emoji: "🪟", label: "Vista" },
  { emoji: "🌅", label: "Vista panorâmica" },
  { emoji: "⚡", label: "Energia solar" },
  { emoji: "💧", label: "Água quente" },
  { emoji: "🌐", label: "Internet fibra" },
  { emoji: "🎉", label: "Área de festas" },
  { emoji: "🍻", label: "Bar" },
  { emoji: "🌙", label: "Área noturna" },
];

// ─── Icon Picker ──────────────────────────────────────────────────────────────
function IconPicker({
  value,
  onSelect,
  onClose,
}: {
  value: string;
  onSelect: (emoji: string, label: string) => void;
  onClose: () => void;
}) {
  const [search, setSearch] = useState("");
  const filtered = ICON_LIBRARY.filter((i) =>
    i.label.toLowerCase().includes(search.toLowerCase()) ||
    i.emoji.includes(search)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card rounded-3xl border border-border shadow-2xl w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-border">
          <h3 className="font-bold">Escolha um ícone</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground text-xl leading-none">×</button>
        </div>

        {/* Search */}
        <div className="px-4 py-3 relative">
          <Search size={15} className="absolute left-7 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar ícone..."
            autoFocus
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#FF385C]/30 focus:border-[#FF385C]"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5 px-4 pb-4 max-h-80 overflow-y-auto">
          {filtered.map((item) => (
            <button
              key={item.emoji + item.label}
              onClick={() => { onSelect(item.emoji, item.label); onClose(); }}
              className={`flex flex-col items-center gap-1 p-2.5 rounded-xl hover:bg-[#FF385C]/10 transition-colors text-center ${
                value === item.emoji ? "bg-[#FF385C]/15 ring-1 ring-[#FF385C]/50" : ""
              }`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-xs text-muted-foreground leading-tight line-clamp-2">{item.label}</span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-5 text-center py-8 text-muted-foreground text-sm">
              Nenhum ícone encontrado
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export function AdminComodidades() {
  const { comodidades, loadingComodidades, fetchComodidades } = useApp();

  const [label, setLabel] = useState("");
  const [icon, setIcon] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !icon) { setError("Preencha o nome e selecione um ícone."); return; }
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const maxOrdem = comodidades.reduce((max, c) => Math.max(max, c.ordem ?? 0), 0);
      const { error: err } = await supabase.from("comodidades").insert({
        label: label.trim(),
        icon,
        ordem: maxOrdem + 1,
      });
      if (err) throw err;
      setSuccess("Comodidade adicionada!");
      setLabel("");
      setIcon("");
      fetchComodidades();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remover esta comodidade?")) return;
    setDeletingId(id);
    try {
      const { error: err } = await supabase.from("comodidades").delete().eq("id", id);
      if (err) throw err;
      fetchComodidades();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {pickerOpen && (
        <IconPicker
          value={icon}
          onSelect={(emoji, lbl) => {
            setIcon(emoji);
            if (!label) setLabel(lbl);
          }}
          onClose={() => setPickerOpen(false)}
        />
      )}

      {/* ── Add form ──────────────────────────────────────────────── */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
          <Plus size={18} className="text-[#FF385C]" />
          Adicionar comodidade
        </h2>

        <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
          {/* Icon selector */}
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className={`w-14 h-11 rounded-xl border flex items-center justify-center text-2xl flex-shrink-0 transition-colors ${
              icon
                ? "border-[#FF385C]/40 bg-[#FF385C]/5"
                : "border-border border-dashed hover:border-[#FF385C]/40 hover:bg-muted/50 text-muted-foreground text-sm"
            }`}
          >
            {icon || "＋"}
          </button>

          {/* Label */}
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Ex: Piscina, Wi-Fi, Ar-condicionado..."
            className="flex-1 px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#FF385C]/30 focus:border-[#FF385C] transition-all"
          />

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E31C5F] transition-colors disabled:opacity-50 whitespace-nowrap"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Plus size={15} />
            )}
            Adicionar
          </button>
        </form>

        {error && <p className="text-sm text-red-500 mt-3 bg-red-500/10 px-3 py-2 rounded-xl">{error}</p>}
        {success && <p className="text-sm text-emerald-600 mt-3 bg-emerald-500/10 px-3 py-2 rounded-xl">{success}</p>}
      </div>

      {/* ── List ──────────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">
            Comodidades cadastradas
            <span className="ml-2 text-sm font-normal text-muted-foreground">({comodidades.length})</span>
          </h2>
          <button
            onClick={fetchComodidades}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <RefreshCw size={13} />
            Atualizar
          </button>
        </div>

        {loadingComodidades ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded-2xl" />
            ))}
          </div>
        ) : comodidades.length === 0 ? (
          <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
            <span className="text-5xl block mb-3">✨</span>
            <p className="text-muted-foreground text-sm">Nenhuma comodidade cadastrada ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {comodidades.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl border border-border bg-card hover:border-border/80 group transition-colors"
              >
                <GripVertical size={15} className="text-muted-foreground/30 flex-shrink-0" />
                <span className="text-2xl">{c.icon}</span>
                <span className="flex-1 font-medium text-sm">{c.label}</span>
                <button
                  onClick={() => handleDelete(c.id)}
                  disabled={deletingId === c.id}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-all disabled:opacity-40"
                >
                  {deletingId === c.id ? (
                    <span className="w-3.5 h-3.5 border-2 border-muted border-t-red-500 rounded-full animate-spin block" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview */}
      {comodidades.length > 0 && (
        <div className="rounded-2xl border border-border bg-muted/30 p-6">
          <h3 className="font-semibold text-sm text-muted-foreground mb-4">Prévia (como aparece no site)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {comodidades.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 p-3 rounded-xl border border-border/60 bg-card"
              >
                <span className="text-xl">{c.icon}</span>
                <span className="text-sm font-medium">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
