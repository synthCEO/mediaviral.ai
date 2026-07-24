import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, full_name")
    .eq("id", user.id)
    .single();

  return (
    <div className="grid min-h-screen grid-cols-[240px_1fr]">
      <SidebarNav plan={profile?.plan ?? "starter"} />
      <main className="px-10 py-8">{children}</main>
    </div>
  );
}
