async function parseBody(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { error: 'Unexpected server response' };
  }
}

export async function staffRequest(path, { method = 'GET', body, headers } = {}) {
  const response = await fetch(path, {
    method,
    credentials: 'include',
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await parseBody(response);
  if (!response.ok) {
    const error = new Error(data.error || 'Request failed');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const staffApi = {
  me: () => staffRequest('/api/staff/auth/me'),
  login: (email, password) =>
    staffRequest('/api/staff/auth/login', { method: 'POST', body: { email, password } }),
  logout: () => staffRequest('/api/staff/auth/logout', { method: 'POST' }),
  setupStatus: () => staffRequest('/api/staff/auth/setup'),
  setup: (email, password, setupToken) =>
    staffRequest('/api/staff/auth/setup', {
      method: 'POST',
      body: { email, password },
      headers: setupToken ? { 'X-Setup-Token': setupToken } : undefined,
    }),
  listUsers: () => staffRequest('/api/staff/users'),
  addUser: (email, password) =>
    staffRequest('/api/staff/users', { method: 'POST', body: { email, password } }),
  removeUser: (id) => staffRequest(`/api/staff/users/${id}`, { method: 'DELETE' }),
  listVehicles: () => staffRequest('/api/staff/vehicles'),
  listBookings: ({ from, to, vehicleId, status } = {}) => {
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    if (vehicleId) params.set('vehicle_id', vehicleId);
    if (status) params.set('status', status);
    const query = params.toString();
    return staffRequest(`/api/staff/bookings${query ? `?${query}` : ''}`);
  },
  getBooking: (id) => staffRequest(`/api/staff/bookings/${id}`),
  createBooking: (body) => staffRequest('/api/staff/bookings', { method: 'POST', body }),
  updateBooking: (id, body) => staffRequest(`/api/staff/bookings/${id}`, { method: 'PATCH', body }),
  listClashes: ({ vehicleId, startDate, startTime, endDate, endTime, excludeId } = {}) => {
    const params = new URLSearchParams();
    if (vehicleId) params.set('vehicle_id', vehicleId);
    if (startDate) params.set('start_date', startDate);
    if (startTime) params.set('start_time', startTime);
    if (endDate) params.set('end_date', endDate);
    if (endTime) params.set('end_time', endTime);
    if (excludeId) params.set('exclude_id', excludeId);
    return staffRequest(`/api/staff/bookings/clashes?${params.toString()}`);
  },
  listDrivers: ({ q, includeInactive } = {}) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (includeInactive) params.set('include_inactive', '1');
    const query = params.toString();
    return staffRequest(`/api/staff/drivers${query ? `?${query}` : ''}`);
  },
  getDriver: (id) => staffRequest(`/api/staff/drivers/${id}`),
  createDriver: (body) => staffRequest('/api/staff/drivers', { method: 'POST', body }),
  updateDriver: (id, body) => staffRequest(`/api/staff/drivers/${id}`, { method: 'PATCH', body }),
  downloadBookingsCsv: async () => {
    const response = await fetch('/api/staff/bookings/export', { credentials: 'include' });
    if (!response.ok) {
      const data = await parseBody(response);
      const error = new Error(data.error || 'Could not export bookings');
      error.status = response.status;
      error.data = data;
      throw error;
    }

    const blob = await response.blob();
    const disposition = response.headers.get('Content-Disposition') || '';
    const match = disposition.match(/filename="([^"]+)"/);
    const filename = match?.[1] || 'staff-bookings.csv';
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    return filename;
  },
  cleanupStatus: () => staffRequest('/api/staff/bookings/cleanup'),
  deletePreviousYearBookings: (year) =>
    staffRequest('/api/staff/bookings/cleanup', {
      method: 'POST',
      body: { confirm: true, year },
    }),
};
