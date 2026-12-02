CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  email         VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(100),
  created_at    TIMESTAMP DEFAULT now()
);

CREATE TABLE venues (
  id       SERIAL PRIMARY KEY,
  name     VARCHAR(150),
  city     VARCHAR(100),
  capacity INT
);

CREATE TABLE events (
  id        SERIAL PRIMARY KEY,
  venue_id  INT REFERENCES venues(id),
  title     VARCHAR(200),
  starts_at TIMESTAMP,
  onsale_at TIMESTAMP
);

CREATE TABLE ticket_types (
  id             SERIAL PRIMARY KEY,
  event_id       INT REFERENCES events(id),
  name           VARCHAR(50),
  price          NUMERIC(10,2),
  quantity_total INT,
  quantity_sold  INT DEFAULT 0
);

CREATE TABLE orders (
  id         SERIAL PRIMARY KEY,
  user_id    INT REFERENCES users(id),
  event_id   INT REFERENCES events(id),
  status     VARCHAR(20) DEFAULT 'pending',
  total      NUMERIC(10,2),
  created_at TIMESTAMP DEFAULT now(),
  purchase_pass_issued_at TIMESTAMP,
  checkout_delay_ms INT,
  velocity_flagged BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE tickets (
  id             SERIAL PRIMARY KEY,
  order_id       INT REFERENCES orders(id),
  ticket_type_id INT REFERENCES ticket_types(id),
  owner_id       INT REFERENCES users(id),
  status         VARCHAR(20) DEFAULT 'ready',
  qr_code        VARCHAR(255) UNIQUE
);

CREATE TABLE user_signals (
  id      SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  kind    VARCHAR(20),   -- ip, device, card, address
  value   VARCHAR(255),
  UNIQUE (user_id, kind, value)
);

CREATE TABLE queue_entries (
  id        SERIAL PRIMARY KEY,
  event_id  INT REFERENCES events(id),
  user_id   INT REFERENCES users(id),
  ip_subnet VARCHAR(64),
  sort_key  DOUBLE PRECISION,  -- random [0,1) if joined before onsale, else epoch seconds
  joined_at TIMESTAMP DEFAULT LOCALTIMESTAMP,
  UNIQUE (event_id, user_id)
);

CREATE TABLE order_items (
    id             SERIAL PRIMARY KEY,
    order_id       INT REFERENCES orders(id),
    ticket_type_id INT REFERENCES ticket_types(id),
    quantity       INT NOT NULL,
    unit_price     NUMERIC(10,2) NOT NULL
);
