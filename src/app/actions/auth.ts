"use server";

import { redirect } from "next/navigation";
import {
  clearAdminSession,
  createAdminSession,
  credentialsMatch,
  hasAdminConfig,
} from "@/lib/auth";

export type LoginState = {
  error?: string;
};

export async function loginAdmin(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!hasAdminConfig()) {
    return {
      error:
        "Le compte admin n’est pas encore configuré. Ajoute ADMIN_EMAIL, ADMIN_PASSWORD et ADMIN_SESSION_SECRET.",
    };
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Indique l’e-mail et le mot de passe." };
  }

  if (!(await credentialsMatch(email, password))) {
    return { error: "E-mail ou mot de passe incorrect." };
  }

  await createAdminSession();
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}
