-- Exercício 1: Insira 5 usuários
insert into users (first_name, last_name, email, password_hash, salary)
values
('Michael', 'Olise', 'm.olise@email.com', 'HGRGUHGYHF', round(rand() * 10000, 2)),
('Leo', 'Messi', 'leomessi10@email.com', 'UTYRHSSHLS', round(rand() * 10000, 2)),
('Cristiano', 'Ronaldo', 'cr7@email.com', 'OWIEUHDNSGF', round(rand() * 10000, 2)),
('Karim', 'Benzema', 'karim9@email.com', 'LDKHSSVSMZLH', round(rand() * 10000, 2)),
('Antonio', 'Rudiger', 'tomrudi@email.com', 'QWELDDNNDXN', round(rand() * 10000, 2));

-- Exercício 2: Insira 5 perfis para os usuários inseridos
insert into profiles (bio, description, user_id)
select
	concat ('Bio de ', u.first_name),
	concat ('Descrição de ', u.first_name),
	u.id
from users as u
where u.id between 96 and 100;

-- Exercício 3: Insira permissões (roles) para os usuários inseridos
insert into users_roles (user_id, role_id)
select 
	u.id,
	(
		select id
		from roles
		where id between 1 and 4
		order by rand()
		limit 1
	)
from users as u
where u.id between 96 and 100;

-- Exercício 4: Selecione os últimos 5 usuários por ordem decrescente
select * from users where id order by id desc limit 5;
select * from users where id between 96 and 100 order by id desc;

-- Exercício 5: Atualize o último usuário inserido
update users
	set
		first_name = 'Jose (atualizado)',
		last_name = 'Silva',
		email = 'josesilva@email.com',
		password_hash = 'XKDJDUSKSH',
		salary = round(rand() * 10000, 2)
where id = 100;

-- Exercício 6: Remova uma permissão de algum usuário
select * from users_roles where user_id order by user_id desc limit 1;

delete from users_roles where user_id = 100;

-- Exercício 7: Remova um usuário que tem a permissão "PUT"
select * from roles;

delete from users
where id = 
	(
		select user_id
		from (
			select user_id
			from users_roles
			where roles = 2
			order by rand()
			limit 1
		) as u_random
	);

-- Exercício 8: Selecione usuários com perfis e permissões (obrigatório)
select * from users as u
inner join profiles as p on p.user_id = u.id
inner join users_roles as ur on ur.user_id = u.id;

-- Exercício 9: Selecione usuários com perfis e permissões (opcional)
select * from users as u
left join profiles as p on p.user_id = u.id
left join users_roles as ur on ur.user_id = u.id;

-- Exercício 10: Selecione usuários com perfis e permissões ordenando por salário
select * from users as u
left join profiles as p on p.user_id = u.id
left join users_roles as ur on ur.user_id = u.id
order by u.salary desc;
