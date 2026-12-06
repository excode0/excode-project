import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Daftar",
  description: "Buat akun Excode Project gratis dan mulai jelajahi aset digital premium.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
