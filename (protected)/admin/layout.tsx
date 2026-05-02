"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");

    // Only allow Admin or HR. If they are just an employee, kick them to their dashboard.
    if (role !== "admin" && role !== "hr") {
      router.replace("/employee/dashboard");
    } else {
      setIsAuthorized(true);
    }
  }, [router]);

  if (!isAuthorized) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0b0f19]">
        <div className="animate-pulse text-indigo-400 font-medium">Verifying Admin Access...</div>
      </div>
    );
  }

  // ✅ REMOVED: The Sidebar and flex wrapper. 
  // AppShell already provides the Sidebar!
  return <>{children}</>;








}