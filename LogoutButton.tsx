"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  function logout() {
    localStorage.removeItem("username");
    router.push("/login");
  }

  return (
    <button
      onClick={logout}
      style={{
        marginTop: 30,
        padding: "10px 12px",
        borderRadius: 8,
        border: "none",
        background: "#ef4444",
        color: "white",
        width: "100%",
        cursor: "pointer"
      }}
    >
      Logout
    </button>
  );
}
