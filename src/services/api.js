const API_BASE_URL = 'http://localhost:5000/api';
export const SERVER_STATIC_URL = 'http://localhost:5000';

function getAuthHeaders(isFormData = false) {
  const headers = {};
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  const token = localStorage.getItem('admitra_jwt_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...getAuthHeaders(isFormData),
    ...(options.headers || {})
  };

  try {
    const res = await fetch(url, { ...options, headers });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Terjadi kesalahan saat memproses permintaan.');
    }
    return json;
  } catch (err) {
    console.error(`API Error on [${options.method || 'GET'} ${endpoint}]:`, err);
    throw err;
  }
}

export const api = {
  // Auth
  auth: {
    login: (identifier, password, role = 'peserta') => 
      request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ identifier, password, role })
      }),
    register: (data) =>
      request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    me: () => request('/auth/me')
  },

  // Peserta
  peserta: {
    getAll: (params = {}) => {
      const q = new URLSearchParams(params).toString();
      return request(`/peserta${q ? `?${q}` : ''}`);
    },
    getById: (id) => request(`/peserta/${id}`),
    updateProfile: (id, data) =>
      request(`/peserta/${id}/profile`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    updateVerifikasi: (id, { statusVerifikasi, catatanAdmin, berkasUpdates }) =>
      request(`/peserta/${id}/verifikasi`, {
        method: 'PATCH',
        body: JSON.stringify({ statusVerifikasi, catatanAdmin, berkasUpdates })
      }),
    updateSeleksi: (id, { statusSeleksi, ranking, skorAkhir }) =>
      request(`/peserta/${id}/seleksi`, {
        method: 'PATCH',
        body: JSON.stringify({ statusSeleksi, ranking, skorAkhir })
      }),
    reset: () =>
      request('/peserta/reset', {
        method: 'POST'
      })
  },

  // Upload Berkas via Multer
  upload: {
    uploadBerkas: (pesertaId, docKey, file) => {
      const formData = new FormData();
      formData.append('file', file);
      return request(`/upload/${pesertaId}/${docKey}`, {
        method: 'POST',
        body: formData
      });
    }
  },

  // Data Science endpoints
  science: {
    recommendJalur: (data) =>
      request('/science/recommend-jalur', {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    predictKelulusan: (data) =>
      request('/science/predict-kelulusan', {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    forecastKuota: () => request('/science/forecast-kuota'),
    getOverview: () => request('/science/overview')
  }
};
