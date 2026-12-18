import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "./auth";

// Deduplicated per request, so the header and page share one lookup.
export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

// Called by the admin pages and by their server actions, which can be
// invoked directly and so need the check too.
export const requireAdmin = async () => {
  // // Uncomment this (and the redirect import) once admin user(s) is created
  // // import { redirect } from "next/navigation";
  // const session = await getSession();
  // if (session?.user.role !== "admin") {
  //   redirect("/");
  // }
};
