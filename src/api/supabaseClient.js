// src/api/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

// Ganti nilai di bawah dengan URL dan anon key dari Supabase dashboard-mu
const supabaseUrl = 'https://pjxjgktybzwkwrpmsdlf.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqeGpna3R5Ynp3a3dycG1zZGxmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2ODk2ODksImV4cCI6MjA3MTI2NTY4OX0.8-lNkCfuiWU2NfCNuK7Ccq9V4RhIUK9ZbqofLlAtP8g';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);