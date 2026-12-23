-- One table that two companies share, with a wall the database itself keeps.
-- Run once, as the Neon project's own role, on a project made for this step.
begin;

-- Owns the table and never signs in. It has no BYPASSRLS, so FORCE applies to it.
create role toolkit_owner nologin nobypassrls;

-- The Worker signs in as this role. Its password is set outside this file.
create role toolkit_worker login nobypassrls;

create table notes (
	company_id text not null check (company_id <> ''),
	body text not null
);

-- Made-up rows, inserted before the wall goes up.
insert into notes (company_id, body) values
	('shop-a', 'Made-up note 1 of shop A'),
	('shop-a', 'Made-up note 2 of shop A'),
	('shop-b', 'Made-up note 1 of shop B');

-- Turn the wall on, and make it hold for the table's owner too.
alter table notes enable row level security;
alter table notes force row level security;

create policy notes_company on notes
	-- Which rows can be seen. With no company set this is null, so no row matches.
	using (company_id = current_setting('app.company_id', true))
	-- Which rows can be written.
	with check (company_id = current_setting('app.company_id', true));

-- The Worker can read and add notes, and nothing else.
grant usage on schema public to toolkit_worker;
grant select, insert on notes to toolkit_worker;

-- Hand the table over. Membership lets the tests act as the owner.
grant toolkit_owner to current_user;
grant usage, create on schema public to toolkit_owner;
alter table notes owner to toolkit_owner;

commit;
