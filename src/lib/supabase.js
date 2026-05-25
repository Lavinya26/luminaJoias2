import { createClient } from '@supabase/supabase-js';

// Pegando as variáveis do .env do Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Criando a conexão
export const supabase = createClient(supabaseUrl, supabaseKey);