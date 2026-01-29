// API Client for Clinic Management System
// Replaces localStorage-based app.js

const API_BASE_URL = 'http://localhost:3000/api';

class ClinicAPI {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Helper method for API calls
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        const err = new Error(data.error || 'API request failed');
        err.status = response.status;
        err.data = data;
        throw err;
      }
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Patient Management
  async getPatients(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/patients?${params}`);
  }

  async getPatientById(id) {
    return this.request(`/patients/${id}`);
  }

  async registerPatient(patientData) {
    return this.request('/patients', {
      method: 'POST',
      body: patientData,
    });
  }

  async updatePatient(id, patientData) {
    return this.request(`/patients/${id}`, {
      method: 'PUT',
      body: patientData,
    });
  }

  async getDailyArrivals(date) {
    const dateStr = date || new Date().toISOString().split('T')[0];
    return this.request(`/patients/stats/daily-arrivals?date=${dateStr}`);
  }

  // Lab Management
  async getLabRequests(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/lab-requests?${params}`);
  }

  async getLabRequestById(id) {
    return this.request(`/lab-requests/${id}`);
  }

  async createLabRequest(labRequestData) {
    return this.request('/lab-requests', {
      method: 'POST',
      body: labRequestData,
    });
  }

  async updateLabResults(id, results, equipmentUsed = []) {
    return this.request(`/lab-requests/${id}`, {
      method: 'PUT',
      body: { results, equipmentUsed },
    });
  }

  async getPendingLabRequests() {
    return this.request('/lab-requests/pending/all');
  }

  // Prescription Management
  async getPrescriptions(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/prescriptions?${params}`);
  }

  async getPrescriptionById(id) {
    return this.request(`/prescriptions/${id}`);
  }

  async createPrescription(prescriptionData) {
    return this.request('/prescriptions', {
      method: 'POST',
      body: prescriptionData,
    });
  }

  async fillPrescription(id, pharmacyNotes, medicationId, quantityDispensed) {
    return this.request(`/prescriptions/${id}`, {
      method: 'PUT',
      body: { pharmacyNotes, medicationId, quantityDispensed },
    });
  }

  async getPendingPrescriptions() {
    return this.request('/prescriptions/pending/all');
  }

  // Visit Notes
  async getVisitNotes(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/visit-notes?${params}`);
  }

  async getVisitNoteById(id) {
    return this.request(`/visit-notes/${id}`);
  }

  async saveVisitNote(noteData) {
    return this.request('/visit-notes', {
      method: 'POST',
      body: noteData,
    });
  }

  // Inventory Management
  async getInventory(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.request(`/inventory?${params}`);
  }

  async getInventoryItemById(id) {
    return this.request(`/inventory/${id}`);
  }

  async getLowStockItems() {
    return this.request('/inventory/alerts/low-stock');
  }

  async getInventoryByCategory(category) {
    return this.request(`/inventory/category/${category}`);
  }

  // Utility Functions
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  formatDateShort(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  }
}

// Initialize global API instance
const api = new ClinicAPI();

// Notification helper function (global for all pages)
function showNotification(message, type = 'info') {
  console.log(`[${type.toUpperCase()}] ${message}`);
  // You can enhance this with a toast notification UI if needed
  // For now, console logging is sufficient for development
}

// Compatibility layer for existing code
const app = {
  // Patient methods
  getPatients: async (filters) => {
    try {
      return await api.getPatients(filters);
    } catch (error) {
      console.error('Error fetching patients:', error);
      return [];
    }
  },
  
  getPatientById: async (id) => {
    try {
      return await api.getPatientById(id);
    } catch (error) {
      console.error('Error fetching patient:', error);
      return null;
    }
  },
  
  registerPatient: async (patientData) => {
    try {
      return await api.registerPatient(patientData);
    } catch (error) {
      console.error('Error registering patient:', error);
      throw error;
    }
  },
  
  // Lab methods
  getLabRequests: async (filters) => {
    try {
      return await api.getLabRequests(filters);
    } catch (error) {
      console.error('Error fetching lab requests:', error);
      return [];
    }
  },
  
  getLabRequestsByPatient: async (patientId) => {
    try {
      return await api.getLabRequests({ patientId });
    } catch (error) {
      console.error('Error fetching lab requests:', error);
      return [];
    }
  },
  
  createLabRequest: async (patientId, tests, notes) => {
    try {
      return await api.createLabRequest({
        patientId,
        tests,
        notes,
        status: 'pending',
      });
    } catch (error) {
      console.error('Error creating lab request:', error);
      throw error;
    }
  },
  
  updateLabResults: async (requestId, results, equipmentUsed = []) => {
    try {
      return await api.updateLabResults(requestId, results, equipmentUsed);
    } catch (error) {
      console.error('Error updating lab results:', error);
      throw error;
    }
  },
  
  // Prescription methods
  getPrescriptions: async (filters) => {
    try {
      return await api.getPrescriptions(filters);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
      return [];
    }
  },
  
  getPrescriptionsByPatient: async (patientId) => {
    try {
      return await api.getPrescriptions({ patientId });
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
      return [];
    }
  },
  
  getPendingPrescriptions: async () => {
    try {
      return await api.getPendingPrescriptions();
    } catch (error) {
      console.error('Error fetching pending prescriptions:', error);
      return [];
    }
  },
  
  createPrescription: async (patientId, medication, dosage, frequency, duration, notes, doctorName) => {
    try {
      return await api.createPrescription({
        patientId,
        medication,
        dosage,
        frequency,
        duration,
        notes,
        doctorName,
      });
    } catch (error) {
      console.error('Error creating prescription:', error);
      throw error;
    }
  },
  
  fillPrescription: async (prescriptionId, pharmacyNotes, medicationId, quantityDispensed) => {
    try {
      return await api.fillPrescription(prescriptionId, pharmacyNotes, medicationId, quantityDispensed);
    } catch (error) {
      console.error('Error filling prescription:', error);
      throw error;
    }
  },
  
  // Visit notes
  getVisitNotes: async (filters) => {
    try {
      return await api.getVisitNotes(filters);
    } catch (error) {
      console.error('Error fetching visit notes:', error);
      return [];
    }
  },
  
  getVisitNotesByPatient: async (patientId) => {
    try {
      return await api.getVisitNotes({ patientId });
    } catch (error) {
      console.error('Error fetching visit notes:', error);
      return [];
    }
  },
  
  saveVisitNote: async (patientId, assessment, nextSteps, labRequestId, prescriptionIds) => {
    try {
      return await api.saveVisitNote({
        patientId,
        assessment,
        nextSteps,
        doctorName: 'Dr. Emily Carter', // This should come from logged-in user
        labRequestId,
        prescriptionIds: prescriptionIds || [],
      });
    } catch (error) {
      console.error('Error saving visit note:', error);
      throw error;
    }
  },
  
  // Inventory
  getInventory: async (filters) => {
    try {
      return await api.getInventory(filters);
    } catch (error) {
      console.error('Error fetching inventory:', error);
      return [];
    }
  },
  
  updateInventory: async (medicationId, quantity) => {
    try {
      const item = await api.getInventoryItemById(medicationId);
      if (item) {
        const newStock = Math.max(0, item.stock - quantity);
        return await api.request(`/inventory/${medicationId}`, {
          method: 'PUT',
          body: { stock: newStock },
        });
      }
    } catch (error) {
      console.error('Error updating inventory:', error);
      throw error;
    }
  },
  
  // Utility
  formatDate: (dateString) => api.formatDate(dateString),
  formatDateShort: (dateString) => api.formatDateShort(dateString),
  
  // Notifications (kept for compatibility, but could be moved to backend)
  createNotification: (message, type = 'info') => {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // In a real app, this would send to backend
  },
};

