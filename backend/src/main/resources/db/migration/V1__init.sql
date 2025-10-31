-- clients
CREATE TABLE clients (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL
);

-- projects
CREATE TABLE projects (
  id BIGSERIAL PRIMARY KEY,
  project_code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  client_id BIGINT REFERENCES clients(id),
  system_type VARCHAR(50),
  environment VARCHAR(50),
  plan VARCHAR(50),
  sub_plan VARCHAR(255),
  start_date DATE,
  end_date DATE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL
);

-- sequences table
CREATE TABLE project_sequences (
  system_type VARCHAR(50) PRIMARY KEY,
  last_value BIGINT NOT NULL
);
