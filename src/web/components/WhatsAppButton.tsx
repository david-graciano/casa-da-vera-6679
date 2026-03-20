import { MessageCircle } from "lucide-react";

interface Props {
  parte?: "baixo" | "cima";
  variant?: "fab" | "inline";
  label?: string;
}

const PHONE = "5512987063678";

function buildWhatsAppUrl(parte?: "baixo" | "cima") {
  const casa = parte === "cima" ? "Casa de Cima" : parte === "baixo" ? "Casa de Baixo" : "Casa da Vera";
  const msg = encodeURIComponent(
    `Olá! Tenho interesse em reservar a *${casa}*.\n\nNome: \nData de entrada: \nData de saída: \nQuantidade de pessoas: `
  );
  return `https://wa.me/${PHONE}?text=${msg}`;
}

export function WhatsAppButton({ parte, variant = "inline", label }: Props) {
  const url = buildWhatsAppUrl(parte);
  const text = label ?? (parte ? `Reservar ${parte === "cima" ? "Casa de Cima" : "Casa de Baixo"}` : "Fale conosco");

  if (variant === "fab") {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:scale-110 transition-transform"
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle size={26} fill="white" />
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF385C] text-white font-semibold text-sm hover:bg-[#E31C5F] transition-all shadow-lg shadow-[#FF385C]/30 hover:shadow-xl hover:shadow-[#FF385C]/40 hover:-translate-y-0.5"
    >
      <MessageCircle size={18} />
      {text}
    </a>
  );
}
