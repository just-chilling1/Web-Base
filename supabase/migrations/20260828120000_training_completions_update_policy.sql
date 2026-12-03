-- Upsert / merge paths need UPDATE in addition to INSERT (matches user_autopilot_completions).

do $$ begin
  if not exists (
    select 1 from pg_policies
    where tablename = 'user_training_completions'
      and policyname = 'Users can update own training completions'
  ) then
    create policy "Users can update own training completions"
      on public.user_training_completions for update
      using (auth.uid() = user_id);
  end if;
end $$;
