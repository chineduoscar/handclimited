import { sql } from "../config/db.js";

export async function createContactTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS contacts (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(30),
      company VARCHAR(150),
      subject VARCHAR(200) NOT NULL,
      message TEXT NOT NULL,
      is_read BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}

export async function createContact({
  fullName,
  email,
  phone,
  company,
  subject,
  message,
}) {
  const rows = await sql`
    INSERT INTO contacts (full_name, email, phone, company, subject, message)
    VALUES (${fullName}, ${email}, ${phone}, ${company}, ${subject}, ${message})
    RETURNING *
  `;
  return rows[0];
}

export const findAllContacts = () =>
  sql`SELECT * FROM contacts ORDER BY created_at DESC`;

export async function findContactById(id) {
  const rows =
    await sql`UPDATE contacts SET is_read = TRUE WHERE id = ${id} RETURNING *`;
  return rows[0];
}

export async function deleteContactById(id) {
  const rows = await sql`DELETE FROM contacts WHERE id = ${id} RETURNING id`;
  return rows[0];
}
