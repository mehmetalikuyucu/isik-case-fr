"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { AuthCard } from "@/components/auth/auth-card";
import { FormField } from "@/components/auth/form-field";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpFormData } from "@/lib/validations/auth";
import { signUp } from "@/lib/api/auth-requests";
export default function SignUpPage() {
  const router = useRouter();
  const [generalError, setGeneralError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });


  async function onSubmit(data: SignUpFormData) {
    setGeneralError("");
    setIsLoading(true);

    try {
        const user = await signUp(data.fullName, data.email, data.password);
      if (user) {
        router.push("/dashboard");
      }
    } catch (error) {
      setGeneralError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthCard
      title="Create an account"
      description="Enter your information to get started"
      footer={
        <div className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/auth"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </div>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {generalError && (
          <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4" />
            <span>{generalError}</span>
          </div>
        )}

        <FormField
          label="Full name"
          type="text"
          placeholder="John Doe"
          error={errors.fullName?.message}
          disabled={isLoading}
          autoComplete="name"
          {...register("fullName")}
        />

        <FormField
          label="Email"
          type="email"
          placeholder="you@company.com"
          error={errors.email?.message}
          disabled={isLoading}
          autoComplete="email"
          {...register("email")}
        />

        <FormField
          label="Password"
          type="password"
          placeholder="Create a password"
          error={errors.password?.message}
          disabled={isLoading}
          autoComplete="new-password"
          hint="Must be at least 8 characters with uppercase, lowercase, and number"
          {...register("password")}
        />

        <FormField
          label="Confirm password"
          type="password"
          placeholder="Confirm your password"
          error={errors.confirmPassword?.message}
          disabled={isLoading}
          autoComplete="new-password"
          {...register("confirmPassword")}
        />


        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>
    </AuthCard>
  );
}
