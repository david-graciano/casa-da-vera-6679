import { ArrowRight, Star, MapPin, Users, Shield } from "lucide-react";
import { Link } from "wouter";
import { useApp } from "@/context/AppContext";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { photos, loadingPhotos, comodidades, loadingComodidades } = useApp();

  const heroPhoto = photos[0]?.image_url;
  const secondPhoto = photos[1]?.image_url;
  const thirdPhoto = photos[2]?.image_url;

  return (
    <main className="min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          {loadingPhotos ? (
            <Skeleton className="w-full h-full rounded-none" />
          ) : heroPhoto ? (
            <img src={heroPhoto} alt="Casa da Vera" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#FF385C]/20 via-background to-background" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF385C]/20 border border-[#FF385C]/40 text-[#FF385C] text-sm font-medium mb-6 backdrop-blur-sm">
              <Star size={13} fill="currentColor" />
              Aluguel de temporada em São José dos Campos
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Casa da <span className="text-[#FF385C]">Vera</span>
            </h1>

            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Dois espaços únicos para sua família descansar com conforto, privacidade e todo o charme de uma casa aconchegante.
            </p>

            <div className="flex flex-wrap gap-3">
              <WhatsAppButton label="Reservar agora" />
              <Link
                href="/galeria"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                Ver fotos <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
            <div className="w-1 h-2.5 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── Quick info bar ──────────────────────────────────────── */}
      <section className="bg-card border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-[#FF385C]" />
              São José dos Campos – SP
            </div>
            <div className="flex items-center gap-2">
              <Users size={15} className="text-[#FF385C]" />
              2 casas disponíveis
            </div>
            <div className="flex items-center gap-2">
              <Shield size={15} className="text-[#FF385C]" />
              Reserva fácil via WhatsApp
            </div>
          </div>
        </div>
      </section>

      {/* ── The two houses ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Escolha seu espaço</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Dois pavimentos independentes, cada um com sua própria entrada e privacidade total.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Casa de Baixo */}
          <Link href="/casa-baixo" className="group">
            <div className="rounded-3xl overflow-hidden border border-border hover:border-[#FF385C]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF385C]/10 hover:-translate-y-1 bg-card">
              <div className="relative overflow-hidden h-56">
                {loadingPhotos ? (
                  <Skeleton className="w-full h-full rounded-none" />
                ) : secondPhoto ? (
                  <img
                    src={secondPhoto}
                    alt="Casa de Baixo"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#FF385C]/30 to-[#FF385C]/10 flex items-center justify-center">
                    <span className="text-6xl">🏠</span>
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-semibold border border-white/20">
                    Térreo
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Casa de Baixo</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Espaço amplo no térreo com acesso direto ao jardim. Ideal para famílias com crianças.
                </p>
                <span className="text-[#FF385C] font-semibold text-sm flex items-center gap-1">
                  Ver disponibilidade <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>

          {/* Casa de Cima */}
          <Link href="/casa-cima" className="group">
            <div className="rounded-3xl overflow-hidden border border-border hover:border-[#FF385C]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF385C]/10 hover:-translate-y-1 bg-card">
              <div className="relative overflow-hidden h-56">
                {loadingPhotos ? (
                  <Skeleton className="w-full h-full rounded-none" />
                ) : thirdPhoto ? (
                  <img
                    src={thirdPhoto}
                    alt="Casa de Cima"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#FF385C]/30 to-[#FF385C]/10 flex items-center justify-center">
                    <span className="text-6xl">🏡</span>
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-semibold border border-white/20">
                    Superior
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Casa de Cima</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Pavimento superior com vista privilegiada. Espaço moderno e aconchegante.
                </p>
                <span className="text-[#FF385C] font-semibold text-sm flex items-center gap-1">
                  Ver disponibilidade <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── Comodidades dinâmicas ──────────────────────────────── */}
      {(loadingComodidades || comodidades.length > 0) && (
        <section className="bg-card border-y border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-2xl font-bold text-center mb-10">O que oferecemos</h2>
            {loadingComodidades ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} className="h-20 rounded-2xl" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {comodidades.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-col items-center gap-3 p-5 rounded-2xl hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#FF385C]/10 flex items-center justify-center text-2xl">
                      {c.icon}
                    </div>
                    <span className="text-sm font-medium text-center">{c.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-3xl bg-gradient-to-br from-[#FF385C] to-[#E31C5F] p-10 md:p-16 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white -translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para sua próxima escapada?</h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Entre em contato via WhatsApp e garanta sua reserva com facilidade.
            </p>
            <a
              href={`https://wa.me/5512987063678?text=${encodeURIComponent("Olá! Gostaria de fazer uma reserva na Casa da Vera.\n\nNome: \nData de entrada: \nData de saída: \nQuantidade de pessoas: ")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#FF385C] font-bold text-base hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              Falar no WhatsApp <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
