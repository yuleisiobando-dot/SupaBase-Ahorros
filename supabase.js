import { createClient } from '@supabase/supabase-js'
const SUPABASE_URL = 'https://dohmxdfsyxizlxuuiozv.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvaG14ZGZzeXhpemx4dXVpb3p2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcyMDE1MDYsImV4cCI6MjA3Mjc3NzUwNn0.F1_2eqU_d9v0inuGHckL6AAtEgS8XKxsL45AbPafdqY '; 
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);