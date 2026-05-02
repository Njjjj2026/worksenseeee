const BASE = "http://localhost:8000/employees";

export async function getEmployees() {
  const res = await fetch(BASE, { cache: "no-store" });
  return res.json();
}

export async function createEmployee(data: any) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateEmployee(id: number, data: any) {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteEmployee(id: number) {
  await fetch(`${BASE}/${id}`, { method: "DELETE" });
}