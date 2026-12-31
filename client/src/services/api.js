const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

let unauthorizedListener = null;

export function setUnauthorizedListener(listener) {
  unauthorizedListener = listener;
}

/**
 * Centralized fetch wrapper for communicating with the Express REST API.
 * Automatically includes HTTP-only session cookies (`credentials: 'include'`).
 */
export async function apiRequest(endpoint, options = {}) {
  const { skipUnauthorizedBroadcast = false, headers, body, ...rest } = options;
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  const fetchOptions = {
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(headers || {}),
    },
    ...(body !== undefined
      ? { body: typeof body === 'string' ? body : JSON.stringify(body) }
      : {}),
    ...rest,
  };

  const response = await fetch(`${API_BASE_URL}${normalizedEndpoint}`, fetchOptions);

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : null;

  if (!response.ok) {
    if (
      response.status === 401 &&
      !skipUnauthorizedBroadcast &&
      typeof unauthorizedListener === 'function'
    ) {
      unauthorizedListener();
    }

    const error = new Error(
      payload?.message || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    error.errors = payload?.errors || null;
    error.payload = payload;
    throw error;
  }

  return payload;
}

// Health
export const fetchHealthStatus = () => apiRequest('/health');

// Authentication
export const loginAdminApi = (credentials) =>
  apiRequest('/auth/login', {
    method: 'POST',
    body: credentials,
    skipUnauthorizedBroadcast: true,
  });

export const logoutAdminApi = () =>
  apiRequest('/auth/logout', {
    method: 'POST',
    skipUnauthorizedBroadcast: true,
  });

export const fetchAdminSessionApi = () =>
  apiRequest('/auth/me', {
    method: 'GET',
    skipUnauthorizedBroadcast: true,
  });

// Admin Overview
export const fetchAdminOverviewApi = () => apiRequest('/admin/stats');

// Projects
export const fetchProjectsApi = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return apiRequest(`/projects${qs ? `?${qs}` : ''}`, {
    skipUnauthorizedBroadcast: true,
  });
};

export const fetchProjectByIdApi = (id) =>
  apiRequest(`/projects/${encodeURIComponent(id)}`, {
    skipUnauthorizedBroadcast: true,
  });

export const createProjectApi = (projectData) =>
  apiRequest('/projects', {
    method: 'POST',
    body: projectData,
  });

export const updateProjectApi = (id, projectData) =>
  apiRequest(`/projects/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: projectData,
  });

export const patchProjectApi = (id, partialData) =>
  apiRequest(`/projects/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: partialData,
  });

export const deleteProjectApi = (id) =>
  apiRequest(`/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });

// Skills
export const fetchSkillsApi = ({ includeHidden = false } = {}) =>
  apiRequest(`/skills${includeHidden ? '?includeHidden=true' : ''}`, {
    skipUnauthorizedBroadcast: !includeHidden,
  });

export const createSkillApi = (skillData) =>
  apiRequest('/skills', {
    method: 'POST',
    body: skillData,
  });

export const updateSkillApi = (id, skillData) =>
  apiRequest(`/skills/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: skillData,
  });

export const patchSkillApi = (id, partialData) =>
  apiRequest(`/skills/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: partialData,
  });

export const deleteSkillApi = (id) =>
  apiRequest(`/skills/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });

// Profile
export const fetchProfileApi = () =>
  apiRequest('/profile', {
    skipUnauthorizedBroadcast: true,
  });

export const updateProfileApi = (profileData) =>
  apiRequest('/profile', {
    method: 'PUT',
    body: profileData,
  });

// Contact
export const submitContactMessageApi = (messageData) =>
  apiRequest('/contact', {
    method: 'POST',
    body: messageData,
    skipUnauthorizedBroadcast: true,
  });

export const fetchContactMessagesApi = (status = '') =>
  apiRequest(`/contact${status ? `?status=${encodeURIComponent(status)}` : ''}`);

export const fetchContactMessageByIdApi = (id) =>
  apiRequest(`/contact/${encodeURIComponent(id)}`);

export const updateContactMessageStatusApi = (id, statusPayload) =>
  apiRequest(`/contact/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: statusPayload,
  });

export const deleteContactMessageApi = (id) =>
  apiRequest(`/contact/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
