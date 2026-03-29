"use client";
import AuthForm, { FormType } from "@/modules/auth/ui/Form";
import { signInSchema } from "@/modules/auth/formSchema";
import FormCard from "../FormCard";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export const SignInView = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const onSignIn = async (values: { email: string; password: string }) => {
    setError(null);
    await authClient.signIn.email(
      {
        email: values.email,
        password: values.password,
      },
      {
        onSuccess: () => {
          router.push("/");
        },
        onError: (error) => {
          setError(error.error.message);
        },
      },
    );
  };

  const fields = [
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "you@example.com",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "Your password",
    },
  ] as const;

  return (
    <div className="w-full">
      <FormCard
        cardTitle="Sign In"
        cardDesc="Enter your account details to continue"
        cardType="sign-in"
      >
        <AuthForm
          schema={signInSchema}
          fields={fields}
          submitLabel="Sign in"
          formType={FormType.SIGN_IN}
          onSignIn={onSignIn}
          errorMsg={error}
        />
      </FormCard>
    </div>
  );
};
