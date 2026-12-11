import { sql } from "../config/db.js";

export async function createUserTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('user', 'admin', 'superadmin')),
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}

export async function createUser(fullName, email, passwordHash) {
  const rows = await sql`
    INSERT INTO users (full_name, email, password)
    VALUES (${fullName}, ${email}, ${passwordHash})
    RETURNING id, full_name, email, role
  `;
  return rows[0];
}

export async function findUserByEmail(email) {
  const rows = await sql`SELECT * FROM users WHERE email = ${email}`;
  return rows[0];
}

export const findAllUsers = () =>
  sql`SELECT id, full_name, email, role, created_at FROM users ORDER BY created_at DESC`;

export async function findUserById(id) {
  const rows =
    await sql`SELECT id, full_name, email, role, created_at FROM users WHERE id = ${id}`;
  return rows[0];
}

// COALESCE keeps the old value when a field is not sent
export async function updateUserById(id, { fullName, email }) {
  const rows = await sql`
    UPDATE users
    SET full_name = COALESCE(${fullName}, full_name), email = COALESCE(${email}, email)
    WHERE id = ${id}
    RETURNING id, full_name, email, role, created_at
  `;
  return rows[0];
}

export async function updateRoleById(id, role) {
  const rows = await sql`
    UPDATE users SET role = ${role} WHERE id = ${id}
    RETURNING id, full_name, email, role, created_at
  `;
  return rows[0];
}

export async function deleteUserById(id) {
  const rows = await sql`DELETE FROM users WHERE id = ${id} RETURNING id`;
  return rows[0];
}
