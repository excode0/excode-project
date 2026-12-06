import type { Metadata } from "next";
import { ResetForm } from "@/components/auth/reset-form";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Buat password baru untuk akun Excode Project.",
};

export default function ResetPasswordPage() {
  return <ResetForm />;
}
