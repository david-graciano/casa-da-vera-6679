import { Images } from "lucide-react";
import { PhotoGallery } from "@/components/PhotoGallery";
import { useApp } from "@/context/AppContext";

export default function Galeria() {
  const { photos, loadingPhotos } = useApp();

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF385C]/10 border border-[#FF385C]/20 text-[#FF385C] text-sm font-medium mb-4">
            <Images size={14} />
            Galeria de fotos
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Conheça a <span className="text-[#FF385C]">Casa da Vera</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Cada cantinho foi pensado para que você se sinta em casa. Veja os detalhes do espaço.
          </p>
          {!loadingPhotos && photos.length > 0 && (
            <p className="text-sm text-muted-foreground mt-2">
              {photos.length} {photos.length === 1 ? "foto" : "fotos"}
            </p>
          )}
        </div>

        <PhotoGallery />

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">Gostou? Faça sua reserva!</p>
          <a
            href={`https://wa.me/5512987063678?text=${encodeURIComponent("Olá! Vi as fotos da Casa da Vera e gostaria de fazer uma reserva.\n\nNome: \nData de entrada: \nData de saída: \nQuantidade de pessoas: ")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#FF385C] text-white font-semibold hover:bg-[#E31C5F] transition-all shadow-lg shadow-[#FF385C]/30 hover:-translate-y-0.5"
          >
            Reservar via WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
