import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('Adding token to request:', token.substring(0, 20) + '...');
  } else {
    console.log('No token found in localStorage');
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('API Error:', error.response?.status, error.response?.data);
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.log('Authentication failed, redirecting to login');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Symptom Checker API
export const symptomAPI = {
  checkSymptoms: (symptoms) => {
    return api.post('/symptoms/check', symptoms);
  },
  
  getHistory: (userId) => {
    return api.get(`/symptoms/history/${userId}`);
  },
  
  getSymptomCheck: (id) => {
    return api.get(`/symptoms/${id}`);
  }
};

// Medication API
export const medicationAPI = {
  addMedication: (medication, userId) => {
    return api.post(`/medications/user/${userId}`, medication);
  },
  
  getUserMedications: (userId) => {
    return api.get(`/medications/user/${userId}`);
  },
  
  updateMedication: (medicationId, medication) => {
    return api.put(`/medications/${medicationId}`, medication);
  },
  
  deleteMedication: (medicationId) => {
    return api.delete(`/medications/${medicationId}`);
  },
  
  getMedication: (id) => {
    return api.get(`/medications/${id}`);
  }
};

// Chat API
export const chatAPI = {
  sendMessage: (message, context = '') => {
    return api.post('/chat/message', { message, context });
  }
};

// Appointment API
export const appointmentAPI = {
  bookAppointment: (appointment) => {
    return api.post('/appointments/book', appointment);
  },
  
  getPatientAppointments: (patientId) => {
    return api.get(`/appointments/patient/${patientId}`);
  },
  
  getDoctorAppointments: (doctorId) => {
    return api.get(`/appointments/doctor/${doctorId}`);
  },
  
  getAvailableDoctors: () => {
    return api.get('/appointments/doctors');
  },
  
  updateAppointment: (appointmentId, appointment) => {
    return api.put(`/appointments/${appointmentId}`, appointment);
  }
};

// Test API
export const testAPI = {
  testAuth: () => {
    return api.get('/test/auth');
  }
};

export default api;