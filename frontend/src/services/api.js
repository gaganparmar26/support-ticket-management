const DEFAULT_API_URL = "http://localhost:5000/api";
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || DEFAULT_API_URL
).replace(/\/+$/, "");

const getAuthToken = () => localStorage.getItem("token");

const readResponse = async (response) => {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const responseText = await response.text();
  return responseText ? { message: responseText } : {};
};

const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    Accept: "application/json",
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error("Unable to connect to the server. Please try again.");
  }

  const data = await readResponse(response);

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
};

export const loginUser = (credentials) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const getTickets = (status = "All") => {
  const query = status === "All" ? "" : `?status=${encodeURIComponent(status)}`;
  return apiRequest(`/tickets${query}`);
};

export const createTicket = (ticket) =>
  apiRequest("/tickets", {
    method: "POST",
    body: JSON.stringify(ticket),
  });

export const updateTicket = (ticketId, updates) =>
  apiRequest(`/tickets/${ticketId}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  });

export const deleteTicket = (ticketId) =>
  apiRequest(`/tickets/${ticketId}`, { method: "DELETE" });

export const getTicketById = (ticketId) =>
  apiRequest(`/tickets/${ticketId}`);
