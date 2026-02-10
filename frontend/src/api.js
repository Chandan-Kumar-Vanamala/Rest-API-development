const MAIN_BASE = (import.meta.env.VITE_MAIN_API_URL || 'http://localhost:8081').replace(/\/$/, '');
const ACTUATOR_BASE = (import.meta.env.VITE_ACTUATOR_API_URL || 'http://localhost:8082').replace(/\/$/, '');

async function parseBody(response) {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }

  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractMessage(data, response) {
  if (data && typeof data === 'object') {
    if (data.message) {
      return data.message;
    }
    if (data.error) {
      return data.error;
    }
  }
  if (typeof data === 'string') {
    return data;
  }
  return `Request failed (${response.status})`;
}

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const data = await parseBody(response);

  if (!response.ok) {
    const error = new Error(extractMessage(data, response));
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return { data, status: response.status };
}

export function submitCustomer(payload) {
  return requestJson(`${MAIN_BASE}/customer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export function getActivation(id) {
  return requestJson(`${ACTUATOR_BASE}/actuate/activation/${id}`);
}

export function getAllActivations() {
  return requestJson(`${ACTUATOR_BASE}/actuate/activation`);
}

export { MAIN_BASE, ACTUATOR_BASE };
