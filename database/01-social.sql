-- MiniGays 4.5. Подходит для новой установки и обновления с 3.5–4.0.
begin;
create schema if not exists mg35;
revoke all on schema mg35 from public, anon, authenticated;
create table if not exists mg35.people (
 id uuid primary key references auth.users on delete cascade,
 code text unique not null default upper(left(replace(gen_random_uuid()::text,'-',''),12)),
 nick text not null, face text not null, seen timestamptz default now()
);
create table if not exists mg35.links (
 sender uuid references mg35.people on delete cascade,
 recipient uuid references mg35.people on delete cascade,
 confirmed boolean not null default false, created timestamptz default now(),
 check(sender<>recipient), primary key(sender,recipient)
);
create unique index if not exists mg_one_pair on mg35.links(least(sender,recipient),greatest(sender,recipient));
create table if not exists mg35.delivery (
 sender uuid references mg35.people on delete cascade,
 recipient uuid references mg35.people on delete cascade,
 token uuid, room text, sent timestamptz, muted timestamptz,
 primary key(sender,recipient)
);
create index if not exists mg_inbox on mg35.delivery(recipient);
create index if not exists mg_requests on mg35.links(recipient);
create or replace function public.mg_social(op text default 'list', target text default '', arg text default '', nickname text default '', avatar text default '')
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 u uuid:=auth.uid(); other_id uuid; pair mg35.links; result jsonb;
begin
 if u is null then raise exception 'Нет сеанса'; end if;
 insert into mg35.people(id,nick,face) values(u,coalesce(nullif(left(trim(nickname),32),''),'Игрок'),coalesce(nullif(left(avatar,12),''),'🙂'))
 on conflict(id) do update set nick=excluded.nick,face=excluded.face,seen=now()
 where mg35.people.seen<now()-interval '12 seconds' or mg35.people.nick<>excluded.nick or mg35.people.face<>excluded.face;
 if op<>'list' then
   select id into other_id from mg35.people where code=upper(trim(target));
   if other_id is null or other_id=u then raise exception 'Проверь код друга'; end if;
   select * into pair from mg35.links where (sender=u and recipient=other_id) or (sender=other_id and recipient=u) for update;
   if op='request' then
     if pair.sender is not null then raise exception 'Заявка или дружба уже есть'; end if;
     if (select count(*) from mg35.links where sender=u and not confirmed)>=40 then raise exception 'Слишком много исходящих заявок'; end if;
     insert into mg35.links(sender,recipient) values(u,other_id);
   elsif pair.sender is null then raise exception 'Заявка не найдена';
   elsif op='accept' and pair.recipient=u then
     update mg35.links set confirmed=true where sender=other_id and recipient=u;
   elsif op='remove' then
     delete from mg35.delivery where (sender=u and recipient=other_id) or (sender=other_id and recipient=u);
     delete from mg35.links where sender=pair.sender and recipient=pair.recipient;
   elsif not pair.confirmed then raise exception 'Сначала добавь игрока в друзья';
   elsif op='invite' and arg ~ '^[A-HJ-NP-Z2-9]{6}$' then
     insert into mg35.delivery(sender,recipient,token,room,sent) values(u,other_id,gen_random_uuid(),arg,now())
     on conflict(sender,recipient) do update set token=excluded.token,room=excluded.room,sent=now()
       where coalesce(mg35.delivery.muted<=now(),true) and mg35.delivery.sent<=now()-interval '30 seconds';
     if not found then raise exception 'Приглашение пока недоступно'; end if;
   elsif op in ('join','decline','mute') then
     update mg35.delivery set token=null,muted=case when op='mute' then now()+interval '10 minutes' else muted end
       where recipient=u and sender=other_id and token::text=arg and sent>now()-interval '30 seconds';
     if not found then raise exception 'Срок приглашения истёк'; end if;
   elsif op='unmute' then
     update mg35.delivery set muted=null where recipient=u and sender=other_id;
   else raise exception 'Действие недоступно'; end if;
 end if;
 select jsonb_build_object('code',(select code from mg35.people where id=u),'friends',coalesce(jsonb_agg(jsonb_build_object(
 'code',p.code,'name',p.nick,'face',p.face,'online',p.seen>now()-interval '35 seconds',
 'status',case when l.confirmed then 'friend' when l.sender=u then 'out' else 'in' end,
 'muted',coalesce(d.muted>now(),false),
 'invite',case when l.confirmed and d.token is not null and d.sent>now()-interval '30 seconds' and coalesce(d.muted<=now(),true)
 then jsonb_build_object('id',d.token,'room',d.room,'left',30000-1000*extract(epoch from now()-d.sent)) end
 ) order by l.created desc),'[]'::jsonb)) into result
 from mg35.links l join mg35.people p on p.id=case when l.sender=u then l.recipient else l.sender end
 left join mg35.delivery d on d.sender=p.id and d.recipient=u where l.sender=u or l.recipient=u;
 return result;
end $$;
revoke all on function public.mg_social(text,text,text,text,text) from public,anon;
grant execute on function public.mg_social(text,text,text,text,text) to authenticated;

alter table mg35.people add column if not exists bio text not null default '';
alter table mg35.people add column if not exists activity text not null default '';
alter table mg35.people add column if not exists rim int not null default 0;

create or replace function public.mg45(op text, target text, arg text, nickname text, avatar text, activity_text text, about_text text, border_id int)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  u uuid:=auth.uid();
  result jsonb;
  roster jsonb;
  card jsonb;
begin
  result:=public.mg_social(op,target,arg,nickname,avatar);
  update mg35.people set bio=left(about_text,84), activity=left(activity_text,60), rim=border_id
    where id=u and (bio,activity,rim) is distinct from (left(about_text,84),left(activity_text,60),border_id)
    and border_id between 0 and 5;
  select coalesce(jsonb_agg(entry || jsonb_build_object('rim',p.rim,
    'activity',case when entry->>'status'='friend' and (entry->>'online')::boolean then p.activity else '' end)), '[]'::jsonb)
    into roster from jsonb_array_elements(result->'friends') entry join mg35.people p on p.code=entry->>'code';
  return jsonb_set(result,'{friends}',roster);
end $$;
revoke all on function public.mg45(text,text,text,text,text,text,text,int) from public,anon;
grant execute on function public.mg45(text,text,text,text,text,text,text,int) to authenticated;

create or replace function public.mg_card(code_id text)
returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('code',code,'name',nick,'face',face,'bio',bio,'rim',rim)
 from mg35.people where code=upper(trim(code_id)) and auth.uid() is not null
$$;
revoke all on function public.mg_card(text) from public,anon;
grant execute on function public.mg_card(text) to authenticated;
commit;
