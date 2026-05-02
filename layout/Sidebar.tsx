"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Bot,
  MessageSquare,
  GitBranch,
  BarChart3,
  CheckSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import { memo, useEffect, useState } from "react"; // Added hooks

type Props = {
  pathname: string;
  logout: () => void;
};

// 🔥 Role-based navigation
const getNav = (role: string | null) => {
  // 👨‍💼 ADMIN VIEW
  if (role === "admin" || role === "hr") {
    return [
      { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/employees", label: "Employees", icon: Users },
      { href: "/admin/tasks", label: "Assign Tasks", icon: CheckSquare }, // 👈 New
      { href: "/org", label: "Org Chart", icon: GitBranch },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/assistant", label: "AI Assistant", icon: Bot },
      { href: "/chat", label: "Chat", icon: MessageSquare },
    ];
  }

  // 👨‍🔧 EMPLOYEE VIEW
  return [
    { href: "/employee/dashboard", label: "My Dashboard", icon: LayoutDashboard },
    { href: "/employee/tasks", label: "My Tasks", icon: CheckSquare }, // 👈 New
    { href: "/assistant", label: "AI Assistant", icon: Bot },
    { href: "/chat", label: "Chat", icon: MessageSquare },
  ];
};

function SidebarComponent({ pathname, logout }: Props) {
  // 1. Safe State Management
  const [role, setRole] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // 2. Read localStorage strictly on the client side after mount
  useEffect(() => {
    setRole(localStorage.getItem("role"));
    setIsMounted(true);
  }, []);

  // 3. Prevent rendering the nav until we know the role (prevents hydration mismatch)
  if (!isMounted) {
    return (
      <aside className="h-full flex flex-col px-4 py-6 rounded-l-[28px] bg-[#0b0f19]/80 border-r border-white/10">
         <h1 className="text-2xl font-semibold mb-10 px-2 tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          WorkSense
        </h1>
        {/* Optional: Add a subtle loading pulse here if you want */}
      </aside>
    );
  }

  const nav = getNav(role);

  return (
    <aside
      className="
        h-full flex flex-col px-4 py-6
        rounded-l-[28px]
        bg-[#0b0f19]/80
        border-r border-white/10
        transform-gpu translate-z-0 will-change-transform
        contain-layout
      "
    >
      {/* LOGO */}
      <h1 className="text-2xl font-semibold mb-10 px-2 tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
        WorkSense
      </h1>

      {/* NAV */}
      <nav className="flex flex-col gap-2 relative">
        {nav.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative group flex items-center gap-3 px-4 py-3 rounded-xl overflow-hidden"
            >
              {/* Hover background */}
              <span
                className="
                  absolute inset-0 rounded-xl
                  bg-white/10
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-150
                "
              />

              {/* Active state */}
              {active && (
                <motion.span
                  layoutId="active-pill"
                  layout="position"
                  className="
                    absolute inset-0 rounded-xl
                    bg-indigo-500/20
                    border border-indigo-400/30
                  "
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}

              {/* Icon */}
              <Icon
                size={18}
                className={`
                  relative z-10
                  transition-colors duration-150
                  ${
                    active
                      ? "text-indigo-300"
                      : "text-zinc-500 group-hover:text-white"
                  }
                `}
              />

              {/* Label */}
              <span
                className={`
                  relative z-10 text-sm
                  transition-colors duration-150
                  ${
                    active
                      ? "text-white font-medium"
                      : "text-zinc-400 group-hover:text-white"
                  }
                `}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* LOGOUT */}
      <div className="mt-auto px-2">
        <button
          onClick={logout}
          className="
            w-full mt-8 py-2 rounded-lg
            bg-red-500/80 text-white
            hover:bg-red-500
            transition-colors duration-150
          "
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

export default memo(SidebarComponent);