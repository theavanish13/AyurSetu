-- PostgreSQL Initialization Script for AyurSetu
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Grant schema creation rights
GRANT ALL ON SCHEMA public TO PUBLIC;
