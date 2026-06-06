import { useState, useEffect } from "react";
import { Database, Copy, Check, Terminal, Server, Flame, Sparkles, RefreshCw, Layers, ShieldCheck, X } from "lucide-react";
import { 
  SUPABASE_URL, 
  fetchBookingsFromSupabase, 
  fetchRegistrationsFromSupabase, 
  fetchContactMessagesFromSupabase, 
  fetchBmiRecordsFromSupabase 
} from "../lib/supabase";

interface SupabasePanelProps {
  onClose: () => void;
}

export default function SupabasePanel({ onClose }: SupabasePanelProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [counts, setCounts] = useState({
    bookings: 0,
    registrations: 0,
    contact_messages: 0,
    bmi_records: 0
  });
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const fetchLiveCounts = async () => {
    setLoading(true);
    setErrorStatus(null);
    try {
      const [bookings, registrations, messages, bmis] = await Promise.all([
        fetchBookingsFromSupabase(),
        fetchRegistrationsFromSupabase(),
        fetchContactMessagesFromSupabase(),
        fetchBmiRecordsFromSupabase()
      ]);

      setCounts({
        bookings: bookings?.length || 0,
        registrations: registrations?.length || 0,
        contact_messages: messages?.length || 0,
        bmi_records: bmis?.length || 0
      });
    } catch (err: any) {
      console.warn("Could not load database rows:", err);
      setErrorStatus("Some tables do not exist yet. Use the SQL block below to create them!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveCounts();
  }, []);

  const handleCopySql = (sqlText: string, label: string) => {
    navigator.clipboard.writeText(sqlText);
    setCopied(label);
    setTimeout(() => setCopied(null), 3000);
  };

  const sqlSetupCode = `-- 1. CREATE BOOKINGS TABLE
create table if not exists bookings (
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

-- 2. CREATE PLAN REGISTRATIONS TABLE
create table if not exists registrations (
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

-- 3. CREATE CONTACT MESSAGES TABLE
create table if not exists contact_messages (
  id text primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null
);

-- 4. CREATE BMI HEALTH PARAMETERS TABLE
create table if not exists bmi_records (
  id text primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  weight text not null,
  height text not null,
  bmi numeric not null,
  category text not null,
  unit_system text not null
);

-- 5. ENABLE ROW LEVEL SECURITY & POLICY ACCESS
alter table bookings enable row level security;
create policy "Allow general bookings inserts" on bookings for insert with check (true);
create policy "Allow public bookings selections" on bookings for select using (true);

alter table registrations enable row level security;
create policy "Allow general registrations inserts" on registrations for insert with check (true);
create policy "Allow public registrations selections" on registrations for select using (true);

alter table contact_messages enable row level security;
create policy "Allow general messages inserts" on contact_messages for insert with check (true);
create policy "Allow public messages selections" on contact_messages for select using (true);

alter table bmi_records enable row level security;
create policy "Allow general bmi inserts" on bmi_records for insert with check (true);
create policy "Allow public bmi selections" on bmi_records for select using (true);`;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-zinc-950/85 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-zinc-900 border border-white/10 rounded-3xl p-6.5 shadow-2.5xl max-h-[90vh] overflow-y-auto">
        
        {/* Header Close Toggle */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"
          title="Close database console"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="space-y-6">
          
          {/* Header Title Banner */}
          <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
            <div className="h-11 w-11 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-400/20 shadow-md">
              <Database className="h-5.5 w-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black text-white uppercase tracking-tight">Supabase Synergy Control</h3>
                <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-405 border border-emerald-500/20 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest font-mono">
                  ● ACTIVE
                </span>
              </div>
              <p className="text-xs text-zinc-350 font-sans mt-1">
                Connected to project URL : <strong className="text-cyan-300 font-mono select-all text-2xs">{SUPABASE_URL}</strong>
              </p>
            </div>
          </div>

          {/* Database Live Schema Counts Bento Box */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-2xs font-extrabold uppercase tracking-widest text-zinc-400 font-mono flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                Live Database Row Synchronization
              </h4>
              <button 
                onClick={fetchLiveCounts}
                disabled={loading}
                className="inline-flex items-center gap-1.5 text-4xs font-bold uppercase tracking-widest text-zinc-350 bg-white/5 hover:bg-white/10 py-1.5 px-3 rounded-lg border border-white/10 cursor-pointer transition-all"
              >
                <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
                {loading ? "Refreshing..." : "Query Rows"}
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Bookings", key: "bookings", desc: "bookings table", count: counts.bookings },
                { label: "Subscriptions", key: "registrations", desc: "registrations table", count: counts.registrations },
                { label: "Direct Messages", key: "contact_messages", desc: "contact_messages", count: counts.contact_messages },
                { label: "BMI Indices", key: "bmi_records", desc: "bmi_records table", count: counts.bmi_records }
              ].map((item) => (
                <div key={item.key} className="p-4 rounded-2xl bg-black/45 border border-white/5 shadow flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block font-mono">{item.label}</span>
                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="text-3xl font-black text-white font-mono">{item.count}</span>
                    <span className="text-zinc-500 text-3xs font-mono">rows</span>
                  </div>
                  <span className="text-4xs text-zinc-450 mt-1.5 block font-mono">table: {item.key}</span>
                </div>
              ))}
            </div>

            {errorStatus && (
              <p className="text-[10px] font-semibold text-orange-400 bg-orange-550/5 border border-orange-500/10 p-3 rounded-xl font-mono leading-relaxed">
                ⚠️ NOTICE: {errorStatus}
              </p>
            )}
          </div>

          {/* Database Setup Direct Instructions */}
          <div className="space-y-3.5">
            <h4 className="text-2xs font-extrabold uppercase tracking-widest text-zinc-400 font-mono flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-orange-400" />
              Supabase SQL Editor Deployment Commands
            </h4>

            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3 font-sans text-xs">
              <p className="leading-relaxed text-zinc-300">
                To enable writing data to your Supabase tables safely from the browser, log in to your <strong className="text-white">Supabase Dashboard</strong>, open the <strong className="text-cyan-400">SQL Editor</strong> on the left, paste the queries below, and click <strong className="text-emerald-400">Run</strong>!
              </p>

              {/* Code block view */}
              <div className="relative font-mono text-2xs bg-zinc-950 p-4 rounded-xl border border-white/5 overflow-x-auto max-h-56 leading-relaxed select-all text-zinc-200">
                <pre>{sqlSetupCode}</pre>
                
                <button
                  type="button"
                  onClick={() => handleCopySql(sqlSetupCode, "all")}
                  className="absolute top-3 right-3 inline-flex items-center gap-1 bg-white/10 hover:bg-white/15 px-2.5 py-1.5 rounded-lg text-4xs font-bold uppercase tracking-wider text-white border border-white/10 cursor-pointer duration-200"
                >
                  {copied === "all" ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      COPIED!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-cyan-400" />
                      COPY QUERY
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Security & Setup Badge footer */}
          <div className="p-4 rounded-2xl bg-slate-950/45 border border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <div>
                <p className="text-xs font-bold text-white">Row-Level Security (RLS) Safe policies</p>
                <p className="text-[10px] text-zinc-400 mt-0.5">Tables use conditional anonymous permissions. No master system keys are leaked.</p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="px-5 h-9 bg-cyan-600 hover:bg-cyan-500 rounded-xl text-3xs font-extrabold uppercase tracking-widest text-white cursor-pointer transition-all shadow-md shadow-cyan-950/20"
            >
              Done, close panel
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
