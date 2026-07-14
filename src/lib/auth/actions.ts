"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AuthFormState = {
  error?: string;
};

function getRequiredString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getAuthErrorMessage(message: string) {
  if (message.toLowerCase().includes("invalid login credentials")) {
    return "邮箱或密码不正确。";
  }

  if (message.toLowerCase().includes("already registered")) {
    return "这个邮箱已经注册过，请直接登录。";
  }

  return message || "操作失败，请稍后重试。";
}

function getSafeNextPath(value: string) {
  if (!value.startsWith("/")) return "";
  if (value.startsWith("//")) return "";
  if (value.startsWith("/app/") || value === "/admin" || value.startsWith("/admin/")) {
    return value;
  }

  return "";
}

export async function loginAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = getRequiredString(formData, "email");
  const password = getRequiredString(formData, "password");
  const nextPath = getSafeNextPath(getRequiredString(formData, "next"));

  if (!email || !password) {
    return { error: "请输入邮箱和密码。" };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: getAuthErrorMessage(error.message) };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = user
    ? await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle()
    : { data: null };

  if (nextPath.startsWith("/admin") && profile?.role !== "admin") {
    redirect("/app/generate");
  }

  redirect(nextPath || (profile?.role === "admin" ? "/admin" : "/app/generate"));
}

export async function registerAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const fullName = getRequiredString(formData, "fullName");
  const email = getRequiredString(formData, "email");
  const password = getRequiredString(formData, "password");
  const confirmPassword = getRequiredString(formData, "confirmPassword");
  const agreedToTerms = formData.get("agreedToTerms") === "on";

  if (!email || !password || !confirmPassword) {
    return { error: "请输入邮箱和密码。" };
  }

  if (password.length < 8) {
    return { error: "密码至少需要 8 个字符。" };
  }

  if (password !== confirmPassword) {
    return { error: "两次输入的密码不一致。" };
  }

  if (!agreedToTerms) {
    return { error: "请先同意服务条款和隐私政策。" };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName || null,
      },
    },
  });

  if (error) {
    return { error: getAuthErrorMessage(error.message) };
  }

  redirect("/app/generate");
}

export async function logoutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/app/login");
}
