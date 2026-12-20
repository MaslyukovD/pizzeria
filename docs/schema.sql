-- Даталогическая модель из ЛР 7. Приложение создаёт таблицы само (sequelize.sync),
-- этот файл нужен для отчёта и ручного создания БД.

create table menu_categories (
    id serial not null,
    name varchar(50) not null,
    base_category_id integer,
    description varchar(256),
    primary key (id),
    unique (name),
    foreign key (base_category_id) references menu_categories on delete cascade
);

create table dishes (
    id serial not null,
    name varchar(50) not null,
    article varchar(40) not null,
    category_id integer not null,
    price decimal(8,2) not null,
    weight integer,
    description varchar(256),
    primary key (id),
    unique (name),
    unique (article),
    foreign key (category_id) references menu_categories on delete restrict,
    check (price >= 0),
    check (weight >= 0)
);

create table ingredients (
    id serial not null,
    name varchar(50) not null,
    unit varchar(10) not null,
    is_allergen boolean not null default false,
    primary key (id),
    unique (name)
);

create table customers (
    id serial not null,
    name varchar(50) not null,
    phone varchar(20) not null,
    email varchar(50),
    address varchar(256),
    primary key (id),
    unique (phone)
);

create table employees (
    id serial not null,
    name varchar(50) not null,
    position varchar(50) not null,
    phone varchar(20) not null,
    primary key (id),
    unique (phone)
);

create table orders (
    id serial not null,
    customer_id integer not null,
    operator_id integer not null,
    courier_id integer,
    delivery_address varchar(256),
    accepted_at timestamptz not null default now(),
    paid_at timestamptz,
    completed_at timestamptz,
    primary key (id),
    foreign key (customer_id) references customers on delete restrict,
    foreign key (operator_id) references employees on delete restrict,
    foreign key (courier_id) references employees on delete restrict,
    check (paid_at >= accepted_at),
    check (completed_at is null or (paid_at is not null and completed_at >= paid_at)),
    check (courier_id is null or delivery_address is not null)
);

create table dish_ingredients (
    dish_id integer not null,
    ingredient_id integer not null,
    amount decimal(8,2) not null,
    primary key (dish_id, ingredient_id),
    foreign key (dish_id) references dishes on delete cascade,
    foreign key (ingredient_id) references ingredients on delete restrict,
    check (amount > 0)
);

create table order_items (
    order_id integer not null,
    dish_id integer not null,
    qty integer not null,
    price decimal(8,2) not null,
    primary key (order_id, dish_id),
    foreign key (order_id) references orders on delete cascade,
    foreign key (dish_id) references dishes on delete restrict,
    check (qty > 0),
    check (price >= 0)
);
