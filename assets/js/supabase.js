
// ==================================================
// CONEXIÓN CON SUPABASE
// Este archivo centraliza la conexión con la base
// de datos de nuestra invitación.
// ==================================================

import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// URL del proyecto Supabase
const SUPABASE_URL = "https://masvuqwzaofxodxtkyxq.supabase.co";

// Clave pública del proyecto (Publishable key)
const SUPABASE_KEY = "sb_publishable_sqmwOmTeytyEBLaH-jwZKA_XFculx-P";

// Crear conexión
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
