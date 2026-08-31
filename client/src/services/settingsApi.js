const API_BASE = import.meta.env.VITE_API_URL || "/api";

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(data.message || "Request failed");
    error.status = res.status;
    error.errors = data.errors;
    throw error;
  }

  return data;
}

export async function getSettings() {
  const res = await fetch(`${API_BASE}/settings`, { credentials: "include" });
  return handleResponse(res);
}

export async function updateSettings(data) {
  const { name, email, password } = data;
  const res = await fetch(`${API_BASE}/settings`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ name, email, password, confirmPassword: password }),
  });
  return handleResponse(res);
}
