import AuthForm from "@/components/AuthForm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { LoginState } from "@/lib/types";

const LoginPage = () => {
  const loginUserAction = async (prevState: LoginState, formData: FormData) => {
    "use server";

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await auth.api.signInEmail({
        body: {
          email,
          password,
        },
      });
    } catch (error) {
      const err = error as Error;
      return { message: err.message };
    }

    redirect("/protected-route");
  };

  return (
    <>
      <h1>Login Page</h1>
      <AuthForm mode="login" formAction={loginUserAction} />
    </>
  );
};

export default LoginPage;
