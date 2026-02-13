-- Create a table for bookmarks
create table if not exists bookmarks (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  url text not null,
  user_id uuid references auth.users not null default auth.uid()
);

-- Set up Row Level Security (RLS)
alter table bookmarks enable row level security;

-- Policy: Users can view their own bookmarks
create policy "Users can view their own bookmarks" on bookmarks
  for select using (auth.uid() = user_id);

-- Policy: Users can insert their own bookmarks
create policy "Users can insert their own bookmarks" on bookmarks
  for insert with check (auth.uid() = user_id);

-- Policy: Users can update their own bookmarks
create policy "Users can update their own bookmarks" on bookmarks
  for update using (auth.uid() = user_id);

-- Policy: Users can delete their own bookmarks
create policy "Users can delete their own bookmarks" on bookmarks
  for delete using (auth.uid() = user_id);

-- Enable Realtime
-- Note: You might need to enable replication for this table in the Dashboard under Database > Replication
alter publication supabase_realtime add table bookmarks;
