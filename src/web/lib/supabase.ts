import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ─── Types matching your Supabase schema ─────────────────────────────────────

export type ParteCasa = "cima" | "baixo";

export interface Cliente {
  id: string;
  nome: string | null;
  cpf: string | null;
  rg: string | null;
  telefone: string | null;
  email: string | null;
  cep: string | null;
  logradouro: string | null;
  numero: string | null;
  bairro: string | null;
  cidade: string | null;
  uf: string | null;
  created_at: string | null;
}

export interface Reserva {
  id: string;
  locatario_id: string | null;
  parte_casa: ParteCasa | null;
  valor: number | null;
  data_contrato: string | null;
  data_inicial: string | null;
  data_final: string | null;
  hora_entrada: string | null;
  hora_saida: string | null;
  qtd_pessoas: string | null;
  dias: string | null;
  parcelas: string | null;
  ativo: boolean | null;
  created_at: string | null;
  email: string | null;
}

export interface Photo {
  id: string;
  title: string | null;
  description: string | null;
  image_url: string | null;
  created_at: string | null;
}

export interface Video {
  id: string;
  title: string | null;
  description: string | null;
  video_url: string | null;
}

export interface GlobalConfig {
  id: string;
  locadora: string | null;
  testemunha: string | null;
  updated_at: string | null;
}
