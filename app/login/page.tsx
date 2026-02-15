"use client";

import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Lock, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotRedirecting, setForgotRedirecting] = useState(false);

  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { control, handleSubmit } = form;

  // تسجيل الدخول
  const onSubmit = async (data: FormValues) => {
    try {
      setLoading(true);

      const res = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        data
      );

      const token = res.data.token;

      if (token) {
        localStorage.setItem("token", token); // حفظ التوكن
      }

      toast.success("Login successful 🎉");

      setRedirecting(true);
      setTimeout(() => {
        router.push("/");
      }, 1500);

    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // نسيت كلمة السر مع redirect بعد 3 ثواني
  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        { email: forgotEmail }
      );

      toast.success(res.data.message || "Check your email for reset link!");
      setForgotRedirecting(true);

      // إعادة التعيين للـ Login بعد 3 ثواني
      setTimeout(() => {
        setForgotPasswordMode(false);
        setForgotEmail("");
        setForgotRedirecting(false);
      }, 3000);

    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to send email");
    } finally {
      setLoading(false);
    }
  };

  // شاشة إعادة التوجيه بعد login
  if (redirecting) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black to-gray-900 text-white">
        <Loader2 className="h-12 w-12 animate-spin mb-4" />
        <h2 className="text-2xl font-semibold animate-pulse">
          Redirecting to Home...
        </h2>
      </div>
    );
  }

  // شاشة إعادة التوجيه بعد forgot password
  if (forgotRedirecting) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
        <Loader2 className="h-12 w-12 animate-spin mb-4 text-gray-800" />
        <h2 className="text-2xl font-semibold animate-pulse text-gray-800">
          Returning to Login...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            {forgotPasswordMode ? "Forgot Password" : "Login"}
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            {forgotPasswordMode
              ? "Enter your email to reset your password"
              : "Welcome back! Please login to continue"}
          </p>
        </div>

        {!forgotPasswordMode ? (
          // === Login Form ===
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Email */}
            <Controller
              name="email"
              control={control}
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Invalid email format",
                },
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Email</FieldLabel>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input {...field} className="pl-10" />
                  </div>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Password */}
            <Controller
              name="password"
              control={control}
              rules={{
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Password</FieldLabel>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input type="password" {...field} className="pl-10" />
                  </div>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl flex items-center justify-center gap-2 mt-6"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Logging in..." : "Login"}
            </Button>

            {/* Forgot Password Link */}
            <p
              className="text-right text-sm text-gray-600 cursor-pointer hover:underline"
              onClick={() => setForgotPasswordMode(true)}
            >
              Forgot Password?
            </p>

          </form>
        ) : (
          // === Forgot Password Form ===
          <div className="flex flex-col gap-5">
            <Input
              type="email"
              placeholder="Your email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />
            <Button
              onClick={handleForgotPassword}
              disabled={loading}
              className="w-full h-11 rounded-xl flex items-center justify-center gap-2"
            >
              {loading ? "Sending..." : "Send Reset Email"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => setForgotPasswordMode(false)}
              className="w-full h-11 rounded-xl flex items-center justify-center gap-2"
            >
              Back to Login
            </Button>
          </div>
        )}

        {/* Sign Up Link */}
        {!forgotPasswordMode && (
          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <span
              onClick={() => router.push("/signin")}
              className="text-emerald-600 font-semibold cursor-pointer hover:underline"
            >
              Sign in
            </span>
          </p>
        )}
      </div>
    </div>
  );
}