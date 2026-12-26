UPDATE server_members
SET role = 'MODERATOR'
WHERE role = 'ADMIN';

ALTER TABLE server_members
DROP CONSTRAINT server_members_role_check;

ALTER TABLE server_members
ADD CONSTRAINT server_members_role_check
CHECK (role IN ('OWNER', 'MODERATOR', 'MEMBER'));
