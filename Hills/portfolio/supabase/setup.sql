-- Run once in Supabase: SQL Editor > New query > paste > Run
create table public.films (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  title text not null, place text, category text, year text, duration text,
  camera text, stock text, description text, image_url text, video_url text
);
alter table public.films enable row level security;
create policy "anyone can read films" on public.films for select using (true);
create policy "admin manages films" on public.films for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict do nothing;
create policy "anyone can view media" on storage.objects for select using (bucket_id = 'media');
create policy "admin uploads media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "admin deletes media" on storage.objects for delete to authenticated using (bucket_id = 'media');
