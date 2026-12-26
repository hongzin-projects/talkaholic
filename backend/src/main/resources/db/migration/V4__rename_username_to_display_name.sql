ALTER TABLE users
DROP CONSTRAINT users_username_key;

ALTER TABLE users
RENAME COLUMN username TO display_name;

ALTER TABLE users
ALTER COLUMN display_name TYPE VARCHAR(100);
