import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { deleteUserById, getUsers } from "@/models/User";

const UsersTable = async () => {
  await connection();
  await requireAdmin();

  const users = await getUsers();

  // Delete a user
  const deleteUserAction = async (formData: FormData) => {
    "use server";
    await requireAdmin();

    await deleteUserById(formData.get("id") as string);

    revalidatePath("/admin");
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th></th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.role}</td>
            <td>
              <Link href={`/admin/edit/${user.id}`} className="btn">
                Edit
              </Link>
            </td>
            <td>
              <form action={deleteUserAction}>
                <input type="hidden" name="id" value={user.id} />
                <button className="btn">Delete</button>
              </form>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const AdminPage = () => {
  return (
    <main>
      <h1>Admin Page</h1>
      <Suspense fallback={<p>Loading users...</p>}>
        <UsersTable />
      </Suspense>
    </main>
  );
};

export default AdminPage;
