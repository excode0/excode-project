import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke akun Excode Project untuk mengakses library, project, dan dashboard.",
};

export default function LoginPage() {
  return <LoginForm />;
}
