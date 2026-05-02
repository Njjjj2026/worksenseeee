"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import FloatingAppShell from "@/components/layout/FloatingAppShell";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [ready, setReady] = useState(false);

  // pages that DO NOT require login
  const isPublicRoute = pathname.startsWith("/login");

  useEffect(() => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("token")
        : null;

    const role =
      typeof window !== "undefined"
        ? localStorage.getItem("role")
        : null;

    // ❌ NOT LOGGED IN → force login
    if (!token && !isPublicRoute) {
      router.replace("/login");
      return;
    }

    // ✅ LOGGED IN → prevent going back to login
    if (token && isPublicRoute) {
      if (role === "admin") {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/employee/dashboard");
      }
      return;
    }

    // ✅ valid state
    setReady(true);
  }, [pathname, router]);

  // ⏳ Prevent flicker while checking auth
  if (!ready) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#0B0F19] text-white">
        <div className="animate-pulse text-zinc-400">
          Loading workspace...
        </div>
      </div>
    );
  }

  // 🔓 login page renders without layout
  if (isPublicRoute) {
    return <>{children}</>;
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("employee_id");
    localStorage.removeItem("username");
    router.replace("/login");
  }

  // 🧩 Main workspace layout
  return (
    <FloatingAppShell
      sidebar={<Sidebar pathname={pathname} logout={logout} />}
      header={<Topbar />}
    >
      {children}
    </FloatingAppShell>
  );
}