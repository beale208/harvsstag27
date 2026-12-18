create table if not exists kv (
  coll text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  primary key (coll, id)
);
alter table kv enable row level security;
drop policy if exists "read" on kv;
drop policy if exists "insert" on kv;
drop policy if exists "update" on kv;
create policy "read" on kv for select to anon using (true);
create policy "insert" on kv for insert to anon with check (true);
create policy "update" on kv for update to anon using (true) with check (true);
