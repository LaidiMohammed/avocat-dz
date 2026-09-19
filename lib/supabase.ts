import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder";

export const supabase = createClient(url, anon);

/* SQL à appliquer dans Supabase (migrations) :
create table profiles(id uuid primary key references auth.users, role text check(role in ('client','avocat')), nom text, tel text, langue text default 'fr');
create table dossiers(id text primary key, client_id uuid references profiles, avocat_id uuid references profiles, type_litige text, titre text, description text, statut text default 'en_attente', tribunal_fr text, tribunal_ar text, chambre text, date_audience timestamptz, urgence text default 'normale', progression int default 5);
create table documents(id uuid default gen_random_uuid() primary key, dossier_id text references dossiers, path_storage text, taille int);
create table timeline_events(id uuid default gen_random_uuid() primary key, dossier_id text references dossiers, statut text, message_fr text, message_ar text, created_at timestamptz default now());
create table audiences(id uuid default gen_random_uuid() primary key, dossier_id text references dossiers, date timestamptz, lieu text);
create table notifications(id uuid default gen_random_uuid() primary key, user_id uuid references profiles, type text, payload jsonb, lu boolean default false);
-- Storage bucket privé : pieces-jointes (PDF/JPG/PNG, 10 Mo)
*/
