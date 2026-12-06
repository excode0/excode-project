import type { Metadata } from "next";
import { ForgotForm } from "@/components/auth/forgot-form";

export const metadata: Metadata = {
  title: "Lupa Password",
  description: "Atur ulang password akun Excode Project melalui email.",
};

export default function ForgotPasswordPage() {
  return <ForgotForm />;
}
