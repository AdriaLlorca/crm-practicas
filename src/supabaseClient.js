import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log("URL:", supabaseUrl) 
console.log("¿Mi clave empieza por eyJ?:", supabaseAnonKey.startsWith("eyJ"));

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
