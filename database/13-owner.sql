-- Выполни в SQL Editor после 01-social.sql. Замени только МОЙ_КОД своим кодом друга.
begin;
create table if not exists mg35.fx13 (
 singleton boolean primary key default true check(singleton),
 operator_id uuid not null references auth.users(id) on delete cascade,
 ticket uuid, lobby text, target integer, effect text, sent timestamptz
);
revoke all on mg35.fx13 from public, anon, authenticated;
alter table mg35.fx13 enable row level security;
do $$
declare chosen uuid;
begin
 select id into strict chosen from mg35.people where code=upper(trim('51B8D6F4352E'));
 insert into mg35.fx13(operator_id) values(chosen)
 on conflict(singleton) do update set operator_id=excluded.operator_id,ticket=null,sent=null;
exception when no_data_found then raise exception 'Проверь код друга в разделе Друзья';
end $$;
create or replace function public.mg_fx13(op text,lobby_id text,recipient integer,fx text,nonce uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare result jsonb;
begin
 if auth.uid() is null then return null; end if;
 if op='check' then return to_jsonb(exists(select 1 from mg35.fx13 where operator_id=auth.uid())); end if;
 if lobby_id is null or lobby_id !~ '^[A-Z2-9]{6}$' then return null; end if;
 if op='issue' and recipient between -1 and 7 and fx in ('kraken','tilt','quake','ice','stop') then
  update mg35.fx13 set ticket=gen_random_uuid(),lobby=lobby_id,target=recipient,effect=fx,sent=clock_timestamp()
   where operator_id=auth.uid() and (sent is null or sent < now()-interval '3 seconds' or fx='stop')
   returning jsonb_build_object('ticket',ticket,'fx',effect,'to',target) into result;
 elsif op='read' then
  select jsonb_build_object('ticket',ticket,'fx',effect,'to',target) into result from mg35.fx13
   where ticket=nonce and lobby=lobby_id and sent>now()-interval '6 seconds';
 end if;
 return result;
end $$;
revoke all on function public.mg_fx13(text,text,integer,text,uuid) from public,anon;
grant execute on function public.mg_fx13(text,text,integer,text,uuid) to authenticated;
commit;
