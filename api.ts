const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request(path: string, options: any = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token && !path.includes("/auth/")) {
    // Clean token of any potential double quotes from localStorage
    const cleanToken = token.replace(/['"]+/g, '');
    
    // ✅ MUST match your backend: def get_current_user(token: str = Header(...))
    headers["token"] = cleanToken; 
    headers["Authorization"] = `Bearer ${cleanToken}`; 
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const text = await res.text();

  if (!res.ok) {
    if (res.status === 401 && !path.includes("/auth/")) {
      localStorage.clear();
      window.location.href = "/login";
    }
    throw new Error(text || "Request failed");
  }

  try {
    return JSON.parse(text);
  } catch (e) {
    return text;
  }
}

export const api = {
  get: (path: string) => request(path, { method: "GET" }),
  post: (path: string, body: any) => request(path, { method: "POST", body: JSON.stringify(body) }),
  put: (path: string, body: any) => request(path, { method: "PUT", body: JSON.stringify(body) }),
  
  // ✅ ADD THIS METHOD:
  patch: (path: string, body?: any) => 
    request(path, { 
      method: "PATCH", 
      body: body ? JSON.stringify(body) : undefined 
    }),

  delete: (path: string) => request(path, { method: "DELETE" }),
};