import { redirect } from "next/navigation";

export default function AdminGenerationsPage() {
  redirect("/admin?tab=generations");
}
