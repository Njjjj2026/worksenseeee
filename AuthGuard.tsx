"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthGuard({ 
  children, 
  roleRequired 
}: { 
  children: React.ReactNode; 
  roleRequired?: "admin" | "employee"; 
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // 200ms delay to ensure localStorage is readable after a redirect
    const check = setTimeout(() => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      if (!token) {
        router.replace("/login");
      } else if (roleRequired && role !== roleRequired) {
        // Redirect to their own correct dashboard
        router.replace(role === "admin" ? "/admin/dashboard" : "/employee/dashboard");
      } else {
        setAuthorized(true);
      }
    }, 200);

    return () => clearTimeout(check);
  }, [router, roleRequired]);

  if (!authorized) {
    return <div className="h-screen w-full bg-[#0b0f19]" />; // Simple dark loading state
  }

  return <>{children}</>;
}