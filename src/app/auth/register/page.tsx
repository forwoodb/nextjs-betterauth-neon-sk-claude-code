import AuthForm from "@/components/AuthForm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { LoginState } from "@/lib/types";

const RegisterPage = () => {
  const registerEmailAction = async (
    prevState: LoginState,
    formData: FormData,
  ) => {
    "use server";

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await auth.api.signUpEmail({
        body: {
          name,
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
      <h1>Register Page</h1>
      <AuthForm mode="register" formAction={registerEmailAction} />
    </>
  );
};

export default RegisterPage;
