-- Share onto a group assessment board only when that board is enabled.

create or replace function public.share_assessment_with_group(
  p_group_id uuid,
  p_source_record_id uuid,
  p_board_key text
)
returns public.group_assessment_shares
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  cleaned text := btrim(coalesce(p_board_key, ''));
  rec public.performance_records;
  created public.group_assessment_shares;
  board_on boolean := false;
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;

  if not public.is_group_member(p_group_id) then
    raise exception 'Not a member of this group';
  end if;

  if cleaned = '' then
    raise exception 'Board key is required';
  end if;

  select exists (
    select 1
    from public.group_leaderboard_assessments gla
    where gla.group_id = p_group_id
      and gla.board_key = cleaned
      and gla.is_enabled = true
  ) into board_on;

  if not board_on then
    raise exception 'That assessment leaderboard is not enabled for this group';
  end if;

  select * into rec
  from public.performance_records pr
  where pr.id = p_source_record_id;

  if rec.id is null then
    raise exception 'Assessment result not found';
  end if;

  if rec.user_id is distinct from uid then
    raise exception 'You can only share your own assessments';
  end if;

  insert into public.group_assessment_shares (
    group_id, user_id, source_record_id, board_key
  )
  values (p_group_id, uid, p_source_record_id, cleaned)
  on conflict (group_id, source_record_id)
  do update set
    board_key = excluded.board_key,
    shared_at = now()
  returning * into created;

  return created;
end;
$$;

revoke all on function public.share_assessment_with_group(uuid, uuid, text)
  from public;
grant execute on function public.share_assessment_with_group(uuid, uuid, text)
  to authenticated;
