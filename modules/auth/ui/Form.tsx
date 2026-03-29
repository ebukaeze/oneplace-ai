"use client";

import * as React from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FieldValues } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldDescription,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { useRouter } from "next/router";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { OctagonAlertIcon } from "lucide-react";

export enum FormType {
  SIGN_IN = "SIGN_IN",
  SIGN_UP = "SIGN_UP",
}

export type FormField<T extends Record<string, any> = Record<string, any>> = {
  name: keyof T & string;
  label: string;
  type?: "text" | "email" | "password" | "tel" | "url";
  placeholder?: string;
  description?: string;
};

type AuthFormProps<T extends FieldValues = FieldValues> = {
  schema: z.ZodSchema<T>;
  fields: readonly FormField<T>[];
  initialValues?: Partial<T>;
  submitLabel?: string;
  formType: FormType;
  onSignIn?: (values: T) => void | Promise<void>;
  onSignUp?: (values: T) => void | Promise<void>;
  className?: string;
  errorMsg?: string | null;
};

function AuthForm<T extends FieldValues = FieldValues>({
  schema,
  fields,
  initialValues,
  submitLabel = "Submit",
  formType,
  onSignIn,
  onSignUp,
  className,
  errorMsg,
}: AuthFormProps<T>) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<T>({
    resolver: zodResolver(schema as any),
    defaultValues: initialValues as any,
  });

  const handleFormSubmit = async (values: T) => {
    if (formType === FormType.SIGN_IN && onSignIn) {
      await onSignIn(values);
    } else if (formType === FormType.SIGN_UP && onSignUp) {
      await onSignUp(values);
    }
  };

  return (
    <form
      className={className}
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
    >
      <FieldGroup>
        {fields.map((field) => {
          const error = errors[field.name];
          return (
            <Field key={field.name}>
              <FieldLabel htmlFor={field.name}>{field.label}</FieldLabel>
              <FieldContent>
                <Input
                  id={field.name}
                  type={field.type ?? "text"}
                  placeholder={field.placeholder}
                  autoComplete={"off"}
                  {...register(field.name as any)}
                />
                {field.description && (
                  <FieldDescription>{field.description}</FieldDescription>
                )}
                <FieldError
                  errors={error ? [{ message: String(error.message) }] : []}
                />
              </FieldContent>
            </Field>
          );
        })}
      </FieldGroup>
      {!!errorMsg && (
        <Alert className="bg-destructive/10 border-none">
          <OctagonAlertIcon className="h-4 w-4 text-destructive!" />
          <AlertTitle>{errorMsg}</AlertTitle>
        </Alert>
      )}

      <Button type="submit" className="mt-4 w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting ..." : submitLabel}
      </Button>
    </form>
  );
}

export default AuthForm;
