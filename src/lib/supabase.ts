import { createClient } from "@supabase/supabase-js";

// Use Vite environment variables, falling back to the Supabase endpoint you provided.
export const SUPABASE_URL = (((import.meta as any).env?.VITE_SUPABASE_URL) || "https://fqqbiqehmagiqvsjpkin.supabase.co").trim();
export const SUPABASE_ANON_KEY = (((import.meta as any).env?.VITE_SUPABASE_ANON_KEY) || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxcWJpcWVobWFnaXF2c2pwa2luIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3NTc3MjYsImV4cCI6MjA5NjMzMzcyNn0.Mpg5ATITTmwjnzxucEly_6f5pI5A36zZX9m_nBoKP0w").trim();

// Create a single Supabase Client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * SQL Schema script to run in Supabase SQL Editor:
 * 
-- Create Bookings Table
create table if nulls bookings (
  id text primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  class_name text not null,
  trainer_name text not null,
  slot text not null,
  user_name text not null,
  user_email text not null,
  user_phone text not null,
  status text not null,
  date text not null
);

-- Create Registrations Table 
create table if nulls registrations (
  id text primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  plan_name text not null,
  billing_cycle text not null,
  price text not null,
  user_name text not null,
  user_email text not null,
  user_phone text not null,
  status text not null
);

-- Create Contact Messages Table
create table if nulls contact_messages (
  id text primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null
);

-- Create BMI Records Table
create table if nulls bmi_records (
  id text primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  weight text not null,
  height text not null,
  bmi numeric not null,
  category text not null,
  unit_system text not null
);

-- Enable RLS and insert policies on all tables so your users can send entries from the browser app
alter table bookings enable row level security;
create policy "Allow public insertions" on bookings for insert with check (true);
create policy "Allow public selections" on bookings for select using (true);

alter table registrations enable row level security;
create policy "Allow public insertions" on registrations for insert with check (true);
create policy "Allow public selections" on registrations for select using (true);

alter table contact_messages enable row level security;
create policy "Allow public insertions" on contact_messages for insert with check (true);
create policy "Allow public selections" on contact_messages for select using (true);

alter table bmi_records enable row level security;
create policy "Allow public insertions" on bmi_records for insert with check (true);
create policy "Allow public selections" on bmi_records for select using (true);
 */

export interface BookingPayload {
  id: string;
  class_name: string;
  trainer_name: string;
  slot: string;
  user_name: string;
  user_email: string;
  user_phone: string;
  status: string;
  date: string;
}

export interface RegistrationPayload {
  id: string;
  plan_name: string;
  billing_cycle: string;
  price: string;
  user_name: string;
  user_email: string;
  user_phone: string;
  status: string;
}

export interface ContactMessagePayload {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface BmiPayload {
  id: string;
  weight: string;
  height: string;
  bmi: number;
  category: string;
  unit_system: string;
}

// 1. Bookings Sync APIs
export async function saveBookingToSupabase(booking: BookingPayload) {
  try {
    const { data, error } = await supabase.from("bookings").insert([booking]).select();
    if (error) {
      console.warn("Supabase bookings table insert skipped/error:", error.message);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    console.error("Supabase booking catch:", err);
    return { success: false, error: err?.message || err };
  }
}

// 2. Registrations Sync APIs
export async function saveRegistrationToSupabase(registration: RegistrationPayload) {
  try {
    const { data, error } = await supabase.from("registrations").insert([registration]).select();
    if (error) {
      console.warn("Supabase registrations table insert skipped/error:", error.message);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    console.error("Supabase registration catch:", err);
    return { success: false, error: err?.message || err };
  }
}

// 3. Contact Messages Sync APIs
export async function saveContactMsgToSupabase(msg: ContactMessagePayload) {
  try {
    const { data, error } = await supabase.from("contact_messages").insert([msg]).select();
    if (error) {
      console.warn("Supabase contact_messages table insert skipped/error:", error.message);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    console.error("Supabase contact message catch:", err);
    return { success: false, error: err?.message || err };
  }
}

// 4. BMI Records Sync APIs
export async function saveBmiToSupabase(bmi: BmiPayload) {
  try {
    const { data, error } = await supabase.from("bmi_records").insert([bmi]).select();
    if (error) {
      console.warn("Supabase bmi_records table insert skipped/error:", error.message);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    console.error("Supabase bmi catch:", err);
    return { success: false, error: err?.message || err };
  }
}

// Fetch helper functions to reload latest saved entries in real-time if tables exist
export async function fetchBookingsFromSupabase() {
  try {
    const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  } catch (err) {
    console.warn("Could not fetch bookings from Supabase, possibly table not created yet:", err);
    return [];
  }
}

export async function fetchRegistrationsFromSupabase() {
  try {
    const { data, error } = await supabase.from("registrations").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  } catch (err) {
    console.warn("Could not fetch registrations from Supabase, possibly table not created yet:", err);
    return [];
  }
}

export async function fetchContactMessagesFromSupabase() {
  try {
    const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  } catch (err) {
    console.warn("Could not fetch contact messages from Supabase:", err);
    return [];
  }
}

export async function fetchBmiRecordsFromSupabase() {
  try {
    const { data, error } = await supabase.from("bmi_records").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  } catch (err) {
    console.warn("Could not fetch BMI records from Supabase:", err);
    return [];
  }
}
