import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { getUserById, updateUserById } from "@/models/User";

type EditPageProps = PageProps<"/admin/edit/[id]">;

const EditUserForm = async ({ params }: Pick<EditPageProps, "params">) => {
  const { id } = await params;
  await requireAdmin();

  const user = await getUserById(id);
  if (!user) notFound();

  const updateUser = async (formData: FormData) => {
    "use server";
    await requireAdmin();

    await updateUserById(id, {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      role: formData.get("role") === "admin" ? "admin" : "user",
    });

    redirect("/admin");
  };

  return (
    <form action={updateUser} className="flex flex-col gap-4 w-xs p-4 mx-auto">
      <input
        type="text"
        name="name"
        defaultValue={user.name}
        className="input"
        required
      />
      <input
        type="email"
        name="email"
        defaultValue={user.email}
        className="input"
        required
      />
      <select
        name="role"
        id="role"
        className="select"
        defaultValue={user.role ?? "user"}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button className="btn">Update</button>
    </form>
  );
};

const EditUserPage = ({ params }: EditPageProps) => {
  return (
    <main>
      <h1>Edit User Page</h1>
      <Suspense fallback={<p>Loading user...</p>}>
        <EditUserForm params={params} />
      </Suspense>
    </main>
  );
};

export default EditUserPage;
