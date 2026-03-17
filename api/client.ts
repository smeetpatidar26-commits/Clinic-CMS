const API_BASE_URL = "https://cmsback.sampaarsh.cloud";

class ApiError extends Error {
  status: number;
  message: string;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.message = message;
    this.name = "ApiError";
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("token");
  
  const headers = new Headers(options.headers);
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  let data;
  try {
    data = await response.json();
  } catch (err) {
    data = null;
  }

  if (!response.ok) {
    throw new ApiError(response.status, data?.error || response.statusText);
  }

  return data as T;
}

export const api = {
  auth: {
    login: (body: any) => request<any>("/auth/login", { method: "POST", body: JSON.stringify(body) }),
    register: (body: any) => request<any>("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  },
  admin: {
    getClinic: () => request<any>("/admin/clinic", { method: "GET" }),
    getUsers: () => request<any[]>("/admin/users", { method: "GET" }),
    createUser: (body: any) => request<any>("/admin/users", { method: "POST", body: JSON.stringify(body) }),
  },
  appointments: {
    book: (body: any) => request<any>("/appointments", { method: "POST", body: JSON.stringify(body) }),
    getMy: () => request<any[]>("/appointments/my", { method: "GET" }),
    getById: (id: number) => request<any>(`/appointments/${id}`, { method: "GET" }),
  },
  queue: {
    getDaily: (date: string) => request<any[]>(`/queue?date=${date}`, { method: "GET" }),
    updateStatus: (id: number, body: any) => request<any>(`/queue/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  },
  doctor: {
    getQueue: () => request<any[]>("/doctor/queue", { method: "GET" }),
  },
  prescriptions: {
    getMy: () => request<any[]>("/prescriptions/my", { method: "GET" }),
    add: (appointmentId: number, body: any) => request<any>(`/prescriptions/${appointmentId}`, { method: "POST", body: JSON.stringify(body) }),
  },
  reports: {
    getMy: () => request<any[]>("/reports/my", { method: "GET" }),
    add: (appointmentId: number, body: any) => request<any>(`/reports/${appointmentId}`, { method: "POST", body: JSON.stringify(body) }),
  }
};
