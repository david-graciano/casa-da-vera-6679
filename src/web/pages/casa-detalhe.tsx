import { ArrowLeft, Users, Clock, CalendarCheck, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import type { ParteCasa } from "@/lib/supabase";
import { useApp } from "@/context/AppContext";
import { AvailabilityCalendar } from "@/components/AvailabilityCalendar";
import { NextAvailableBadge } from "@/components/NextAvailableBadge";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Skeleton } from "@/components/ui/skeleton";

interface CasaConfig {
  parte: ParteCasa;
  nome: string;
  subtitulo: string;
  descricao: string;
  detalhes: string[];
}

const CONFIGS: Record<ParteCasa, CasaConfig> = {
  baixo: {
    parte: "baixo",
    nome: "Casa de Baixo",
    subtitulo: "Pavimento Térreo · Acesso ao jardim",
    descricao:
      "Espaço confortável e aconchegante no andar térreo, com acesso direto ao jardim. Ideal para famílias com crianças ou para quem busca mais praticidade no dia a dia. O ambiente é amplo, bem ventilado e completamente equipado para uma estadia inesquecível.",
    detalhes: [
      "Entrada privativa independente",
      "Acesso direto ao jardim e área externa",
      "Cozinha completamente equipada",
      "Sala de estar ampla",
      "Banheiro privativo",
    ],
  },
  cima: {
    parte: "cima",
    nome: "Casa de Cima",
    subtitulo: "Pavimento Superior · Vista privilegiada",
    descricao:
      "Pavimento superior com vista privilegiada e ambiente sofisticado. Perfeito para casais ou pequenos grupos que buscam conforto e privacidade. O espaço é moderno, bem decorado e oferece uma experiência de hospedagem completa.",
    detalhes: [
      "Entrada privativa independente",
      "Vista panorâmica privilegiada",
      "Cozinha completamente equipada",
      "Sala de estar aconchegante",
      "Banheiro privativo",
    ],
  },
};

interface Props {
  parte: ParteCasa;
}

export function CasaDetalhePage({ parte }: Props) {
  const config = CONFIGS[parte];
  const { photos, loadingPhotos, comodidades, loadingComodidades } = useApp();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const galleryPhotos = photos.slice(0, 6);

  return (
    <main className="min-h-screen pt-16">
      {/* ── Hero photo strip ──────────────────────────────────── */}
      <section className="relative">
        {loadingPhotos ? (
          <Skeleton className="w-full h-72 md:h-[480px] rounded-none" />
        ) : galleryPhotos.length > 0 ? (
          <div className="grid grid-cols-4 grid-rows-2 gap-2 h-72 md:h-[480px]">
            <div
              className="col-span-2 row-span-2 relative overflow-hidden cursor-pointer group"
              onClick={() => setLightboxIdx(0)}
            >
              <img
                src={galleryPhotos[0]?.image_url ?? ""}
                alt="Principal"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
            {[1, 2, 3, 4].map((i) =>
              galleryPhotos[i] ? (
                <div
                  key={i}
                  className="relative overflow-hidden cursor-pointer group"
                  onClick={() => setLightboxIdx(i)}
                >
                  <img
                    src={galleryPhotos[i].image_url ?? ""}
                    alt={`Foto ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              ) : (
                <div key={i} className="bg-muted" />
              )
            )}
          </div>
        ) : (
          <div className="w-full h-72 md:h-[480px] bg-gradient-to-br from-[#FF385C]/20 to-[#FF385C]/5 flex items-center justify-center">
            <span className="text-8xl">{parte === "cima" ? "🏡" : "🏠"}</span>
          </div>
        )}

        <div className="absolute top-4 left-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm text-sm font-medium hover:bg-white dark:hover:bg-black/80 transition-colors shadow-md"
          >
            <ArrowLeft size={15} />
            Voltar
          </Link>
        </div>
      </section>

      {/* ── Content ───────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title */}
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold">{config.nome}</h1>
                  <p className="text-muted-foreground mt-1">{config.subtitulo}</p>
                </div>
                <NextAvailableBadge parte={parte} />
              </div>
            </div>

            <hr className="border-border/50" />

            {/* Quick info */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-9 h-9 rounded-xl bg-[#FF385C]/10 flex items-center justify-center">
                  <Users size={16} className="text-[#FF385C]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Capacidade</p>
                  <p className="font-semibold">Consulte disponibilidade</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-9 h-9 rounded-xl bg-[#FF385C]/10 flex items-center justify-center">
                  <Clock size={16} className="text-[#FF385C]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Check-in / Check-out</p>
                  <p className="font-semibold">A combinar</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-9 h-9 rounded-xl bg-[#FF385C]/10 flex items-center justify-center">
                  <CalendarCheck size={16} className="text-[#FF385C]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Reserva</p>
                  <p className="font-semibold">Via WhatsApp</p>
                </div>
              </div>
            </div>

            <hr className="border-border/50" />

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold mb-3">Sobre este espaço</h2>
              <p className="text-muted-foreground leading-relaxed">{config.descricao}</p>
            </div>

            {/* Details */}
            <div>
              <h2 className="text-xl font-bold mb-4">O que você vai encontrar</h2>
              <ul className="space-y-2">
                {config.detalhes.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-[#FF385C]/15 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#FF385C] text-xs">✓</span>
                    </div>
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <hr className="border-border/50" />

            {/* Comodidades dinâmicas */}
            <div>
              <h2 className="text-xl font-bold mb-4">Comodidades</h2>
              {loadingComodidades ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} className="h-14 rounded-xl" />
                  ))}
                </div>
              ) : comodidades.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  Em breve mais informações sobre as comodidades.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {comodidades.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center gap-3 p-3 rounded-xl border border-border/60 bg-card hover:border-[#FF385C]/40 transition-colors"
                    >
                      <span className="text-xl">{c.icon}</span>
                      <span className="text-sm font-medium">{c.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <hr className="border-border/50" />

            {/* Calendar */}
            <div>
              <h2 className="text-xl font-bold mb-2">Disponibilidade</h2>
              <p className="text-muted-foreground text-sm mb-4">
                As datas em vermelho já estão reservadas.
              </p>
              <AvailabilityCalendar parte={parte} />
            </div>
          </div>

          {/* Right column — sticky card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-[#FF385C]/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl">{parte === "cima" ? "🏡" : "🏠"}</span>
                </div>
                <h3 className="font-bold text-lg">{config.nome}</h3>
                <p className="text-muted-foreground text-sm">{config.subtitulo}</p>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                <div className="p-3 rounded-xl bg-muted/50 text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Como reservar?</p>
                  <p>Envie uma mensagem no WhatsApp com seu nome, datas desejadas e quantidade de pessoas. Respondemos rapidamente!</p>
                </div>
              </div>

              <WhatsAppButton parte={parte} variant="inline" />

              <p className="text-center text-xs text-muted-foreground mt-4">
                Resposta rápida · Sem taxas escondidas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && galleryPhotos.length > 0 && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X size={22} />
          </button>
          {galleryPhotos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => i !== null ? (i - 1 + galleryPhotos.length) % galleryPhotos.length : null);
              }}
              className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          <div className="max-w-5xl px-16" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryPhotos[lightboxIdx].image_url ?? ""}
              alt=""
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />
          </div>
          {galleryPhotos.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => i !== null ? (i + 1) % galleryPhotos.length : null);
              }}
              className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}
    </main>
  );
}
