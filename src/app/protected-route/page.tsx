import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

const ProtectedContent = async () => {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  return <h1>Protected Dashboard Page</h1>;
};

const ProtectedPage = () => {
  return (
    <main>
      <Suspense fallback={<p>Loading...</p>}>
        <ProtectedContent />
      </Suspense>
    </main>
  );
};

export default ProtectedPage;
