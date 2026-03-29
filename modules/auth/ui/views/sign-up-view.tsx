"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import AuthForm, { FormType } from "@/modules/auth/ui/Form";
import { signUpSchema } from "@/modules/auth/formSchema";
import FormCard from "../FormCard";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export const SignUpView = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const onSignUp = async (values: {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    setError(null);
    await authClient.signUp.email(
      {
        name: values.fullName,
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
      name: "fullName",
      label: "Full Name",
      type: "text",
      placeholder: "John Doe",
    },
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
      placeholder: "Choose a password",
    },
    {
      name: "confirmPassword",
      label: "Confirm Password",
      type: "password",
      placeholder: "Repeat your password",
    },
  ] as const;

  return (
    <div className="w-full">
      <FormCard cardTitle="Create Account" cardType="sign-up">
        <AuthForm
          schema={signUpSchema}
          fields={fields}
          submitLabel="Sign up"
          formType={FormType.SIGN_UP}
          onSignUp={onSignUp}
          errorMsg={error}
        />
      </FormCard>
    </div>
  );
};
