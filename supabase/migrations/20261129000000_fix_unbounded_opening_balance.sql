-- transaction_opening_balance(p_before => null) is the opening balance of a
-- report with no start date, so nothing precedes it and it is just the
-- starting balance. It was summing every transaction instead, returning the
-- closing balance. Only transactions dated before p_before now count.
create or replace function public.transaction_opening_balance(
  p_workspace_id uuid,
  p_account_id uuid default null,
  p_before date default null
)
returns table (opening_balance numeric)
language sql
stable
security invoker
set search_path = public
as $$
  select
    coalesce((
      select sum(a.starting_balance)
      from public.accounts as a
      where a.workspace_id = p_workspace_id
        and (p_account_id is null or a.id = p_account_id)
    ), 0)
    + coalesce((
      select sum(t.amount)
      from public.transactions as t
      where t.workspace_id = p_workspace_id
        and (p_account_id is null or t.account_id = p_account_id)
        and t.date < p_before
    ), 0) as opening_balance;
$$;
