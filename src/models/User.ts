import { pool } from "@/lib/db";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string | null;
}

export const getUsers = async () => {
  const { rows } = await pool.query<User>(
    `SELECT id, name, email, role FROM users ORDER BY "createdAt"`,
  );
  return rows;
};

export const getUserById = async (id: string) => {
  const { rows } = await pool.query<User>(
    `SELECT id, name, email, role FROM users WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
};

export const updateUserById = async (
  id: string,
  { name, email, role }: { name: string; email: string; role: string },
) => {
  // Better Auth looks users up by lowercase email.
  await pool.query(
    `UPDATE users SET name = $2, email = $3, role = $4, "updatedAt" = now() WHERE id = $1`,
    [id, name, email.toLowerCase(), role],
  );
};

// The user's sessions and accounts are removed by ON DELETE CASCADE.
export const deleteUserById = async (id: string) => {
  await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
};
