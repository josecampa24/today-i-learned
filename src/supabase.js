import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://mceyxkavrqueihhleego.supabase.co/rest/v1/";
const supabaseKey = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZXl4a2F2cnF1ZWloaGxlZWdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5MjIyMjgsImV4cCI6MjEwMDQ5ODIyOH0.1TXOCXqO0_Gv8x-P2E2kokJNuMW9eUiS9IKRRDc6bC8`;
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
