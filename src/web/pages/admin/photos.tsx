import { useState } from "react";
import { Plus, Trash2, Upload, X, ImageIcon, RefreshCw, ExternalLink } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useApp } from "@/context/AppContext";
import { Skeleton } from "@/components/ui/skeleton";

export function AdminPhotos() {
  const { photos, loadingPhotos, fetchPhotos } = useApp();

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setError(null);
  };

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setFile(null);
    setPreview(null);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) { setError("Selecione uma imagem."); return; }
    setUploading(true);
    setError(null);
    setSuccess(null);

    try {
      // 1. Upload para o Supabase Storage
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("photos")
        .upload(fileName, file, { cacheControl: "3600", upsert: false });

      if (uploadError) throw uploadError;

      // 2. Pegar URL pública
      const { data: urlData } = supabase.storage
        .from("photos")
        .getPublicUrl(fileName);

      // 3. Salvar na tabela
      const { error: dbError } = await supabase.from("photos").insert({
        title: title || null,
        description: description || null,
        image_url: urlData.publicUrl,
        created_at: new Date().toISOString(),
      });

      if (dbError) throw dbError;

      setSuccess("Foto adicionada com sucesso!");
      clearForm();
      fetchPhotos();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!confirm("Remover esta foto?")) return;
    setDeletingId(id);
    try {
      // Extrair nome do arquivo do storage
      const parts = imageUrl.split("/photos/");
      if (parts[1]) {
        await supabase.storage.from("photos").remove([parts[1]]);
      }
      // Remover do banco
      const { error: err } = await supabase.from("photos").delete().eq("id", id);
      if (err) throw err;
      fetchPhotos();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* ── Upload form ─────────────────────────────────────────── */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
          <Upload size={18} className="text-[#FF385C]" />
          Adicionar nova foto
        </h2>

        <form onSubmit={handleUpload} className="space-y-4">
          {/* File drop zone */}
          <div
            className={`relative border-2 border-dashed rounded-2xl transition-colors ${
              preview
                ? "border-[#FF385C]/40 bg-[#FF385C]/5"
                : "border-border hover:border-[#FF385C]/40 hover:bg-muted/30 cursor-pointer"
            }`}
          >
            {preview ? (
              <div className="relative">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-52 object-cover rounded-2xl"
                />
                <button
                  type="button"
                  onClick={() => { setFile(null); setPreview(null); }}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center py-12 cursor-pointer">
                <ImageIcon size={36} className="text-muted-foreground/40 mb-3" />
                <span className="text-sm font-medium text-muted-foreground">
                  Clique para selecionar uma imagem
                </span>
                <span className="text-xs text-muted-foreground/60 mt-1">JPG, PNG, WEBP até 10MB</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Título (opcional)</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Sala de estar"
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#FF385C]/30 focus:border-[#FF385C] transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Descrição (opcional)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex: Vista da varanda"
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#FF385C]/30 focus:border-[#FF385C] transition-all"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-500/10 px-3 py-2 rounded-xl">{error}</p>
          )}
          {success && (
            <p className="text-sm text-emerald-600 bg-emerald-500/10 px-3 py-2 rounded-xl">{success}</p>
          )}

          <button
            type="submit"
            disabled={uploading || !file}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF385C] text-white text-sm font-semibold hover:bg-[#E31C5F] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Plus size={16} />
            )}
            {uploading ? "Enviando..." : "Adicionar foto"}
          </button>
        </form>
      </div>

      {/* ── Photo grid ──────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">
            Fotos cadastradas
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({photos.length})
            </span>
          </h2>
          <button
            onClick={fetchPhotos}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <RefreshCw size={13} />
            Atualizar
          </button>
        </div>

        {loadingPhotos ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-40 rounded-2xl" />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
            <ImageIcon size={40} className="text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">Nenhuma foto cadastrada ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {photos.map((photo) => (
              <div key={photo.id} className="group relative rounded-2xl overflow-hidden bg-muted border border-border">
                <img
                  src={photo.image_url ?? ""}
                  alt={photo.title ?? ""}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-200 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <a
                    href={photo.image_url ?? ""}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                  >
                    <ExternalLink size={15} />
                  </a>
                  <button
                    onClick={() => handleDelete(photo.id, photo.image_url ?? "")}
                    disabled={deletingId === photo.id}
                    className="p-2 rounded-full bg-red-500/80 hover:bg-red-500 text-white transition-colors disabled:opacity-50"
                  >
                    {deletingId === photo.id ? (
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin block" />
                    ) : (
                      <Trash2 size={15} />
                    )}
                  </button>
                </div>

                {/* Caption */}
                {photo.title && (
                  <div className="absolute bottom-0 left-0 right-0 px-2.5 py-2 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-white text-xs font-medium truncate">{photo.title}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
