const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const parseJsonResponse = async (response) => {
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = body.message || "Something went wrong";
    const details = Array.isArray(body.errors) ? body.errors.join(", ") : "";
    throw new Error(details ? `${message}: ${details}` : message);
  }

  return body;
};

export const listItems = async () => {
  const response = await fetch(`${API_BASE_URL}/api/inventory`);
  const body = await parseJsonResponse(response);
  return body.data;
};

export const createItem = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/inventory`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await parseJsonResponse(response);
  return body.data;
};

export const updateItem = async (id, payload) => {
  const response = await fetch(`${API_BASE_URL}/api/inventory/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await parseJsonResponse(response);
  return body.data;
};

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/api/inventory/${id}`, {
    method: "DELETE",
  });
  await parseJsonResponse(response);
};
