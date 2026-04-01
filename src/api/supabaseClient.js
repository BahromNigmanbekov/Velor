import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vxgoiloshspsofnrxibc.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ4Z29pbG9zaHNwc29mbnJ4aWJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5NjgzNTgsImV4cCI6MjA5MDU0NDM1OH0.Pv_s55HVfBiFFnkwFAIlygCD-GH7VIjguPEX88Btpi0";

export const supabase = createClient(supabaseUrl, supabaseKey);