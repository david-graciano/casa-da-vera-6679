import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Skeleton } from "@/components/ui/skeleton";

export function PhotoGallery() {
  const { photos, loadingPhotos } = useApp();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const open = (idx: number) => setLightboxIdx(idx);
  const close = () => setLightboxIdx(null);
  const prev = () =>
    setLightboxIdx((i) => (i !== null ? (i - 1 + photos.length) % photos.length : null));
  const next = () =>
    setLightboxIdx((i) => (i !== null ? (i + 1) % photos.length : null));

  if (loadingPhotos) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className={`rounded-2xl ${i === 0 ? "col-span-2 row-span-2 h-64" : "h-32"}`} />
        ))}
      </div>
    );
  }

  if (!photos.length) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p>Nenhuma foto disponível no momento.</p>
      </div>
    );
  }

  return (
    <>
      {/* Masonry-style grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {photos.map((photo, idx) => (
          <div
            key={photo.id}
            onClick={() => open(idx)}
            className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-muted
              ${idx === 0 ? "col-span-2 row-span-2" : ""}
            `}
          >
            <img
              src={photo.image_url ?? ""}
              alt={photo.title ?? "Foto da casa"}
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-105
                ${idx === 0 ? "h-72 md:h-96" : "h-44 md:h-52"}
              `}
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
              <ZoomIn
                size={28}
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg"
              />
            </div>
            {/* Caption */}
            {photo.title && (
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-sm font-medium truncate">{photo.title}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={close}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={22} />
          </button>

          {/* Prev */}
          {photos.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Image */}
          <div
            className="max-w-5xl max-h-[85vh] px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[lightboxIdx].image_url ?? ""}
              alt={photos[lightboxIdx].title ?? ""}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            />
            {(photos[lightboxIdx].title || photos[lightboxIdx].description) && (
              <div className="mt-3 text-center">
                {photos[lightboxIdx].title && (
                  <p className="text-white font-semibold">{photos[lightboxIdx].title}</p>
                )}
                {photos[lightboxIdx].description && (
                  <p className="text-white/60 text-sm mt-1">{photos[lightboxIdx].description}</p>
                )}
              </div>
            )}
            <p className="text-white/40 text-xs text-center mt-2">
              {lightboxIdx + 1} / {photos.length}
            </p>
          </div>

          {/* Next */}
          {photos.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
