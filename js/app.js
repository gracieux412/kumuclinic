// Clinic Management System - Data Management
// All data stored in localStorage for offline functionality

class ClinicApp {
    constructor() {
        this.init();
    }

    init() {
        // Initialize data structures if they don't exist
        if (!localStorage.getItem('patients')) {
            localStorage.setItem('patients', JSON.stringify([]));
        }
        if (!localStorage.getItem('labRequests')) {
            localStorage.setItem('labRequests', JSON.stringify([]));
        }
        if (!localStorage.getItem('prescriptions')) {
            localStorage.setItem('prescriptions', JSON.stringify([]));
        }
        if (!localStorage.getItem('visitNotes')) {
            localStorage.setItem('visitNotes', JSON.stringify([]));
        }
        if (!localStorage.getItem('inventory')) {
            // Initialize with sample inventory
            localStorage.setItem('inventory', JSON.stringify([
                { id: 'MED1001', name: 'Paracetamol 500mg', stock: 350, status: 'In Stock' },
                { id: 'MED1024', name: 'Amoxicillin 250mg', stock: 45, status: 'Low Stock' },
                { id: 'MED2350', name: 'Ibuprofen 400mg', stock: 0, status: 'Out of Stock' },
                { id: 'MED1002', name: 'Lisinopril 10mg', stock: 200, status: 'In Stock' },
                { id: 'MED1003', name: 'Metformin 500mg', stock: 150, status: 'In Stock' }
            ]));
        }
    }

    // Patient Management
    registerPatient(patientData) {
        const patients = this.getPatients();
        const patient = {
            id: 'PAT' + Date.now(),
            ...patientData,
            registeredAt: new Date().toISOString(),
            status: 'active'
        };
        patients.push(patient);
        localStorage.setItem('patients', JSON.stringify(patients));
        return patient;
    }

    getPatients() {
        return JSON.parse(localStorage.getItem('patients') || '[]');
    }

    getPatientById(id) {
        const patients = this.getPatients();
        return patients.find(p => p.id === id);
    }

    // Lab Management
    createLabRequest(patientId, tests, notes) {
        const requests = this.getLabRequests();
        const request = {
            id: 'LAB' + Date.now(),
            patientId,
            tests,
            notes,
            status: 'pending',
            requestedAt: new Date().toISOString(),
            results: null,
            completedAt: null
        };
        requests.push(request);
        localStorage.setItem('labRequests', JSON.stringify(requests));
        return request;
    }

    getLabRequests() {
        return JSON.parse(localStorage.getItem('labRequests') || '[]');
    }

    getLabRequestsByPatient(patientId) {
        const requests = this.getLabRequests();
        return requests.filter(r => r.patientId === patientId);
    }

    updateLabResults(requestId, results) {
        const requests = this.getLabRequests();
        const index = requests.findIndex(r => r.id === requestId);
        if (index !== -1) {
            requests[index].results = results;
            requests[index].status = 'completed';
            requests[index].completedAt = new Date().toISOString();
            localStorage.setItem('labRequests', JSON.stringify(requests));
            return requests[index];
        }
        return null;
    }

    // Prescription Management
    createPrescription(patientId, medication, dosage, frequency, duration, notes, doctorName) {
        const prescriptions = this.getPrescriptions();
        const prescription = {
            id: 'PRES' + Date.now(),
            patientId,
            medication,
            dosage,
            frequency,
            duration,
            notes,
            doctorName,
            status: 'pending',
            createdAt: new Date().toISOString(),
            filledAt: null,
            pharmacyNotes: null
        };
        prescriptions.push(prescription);
        localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
        return prescription;
    }

    getPrescriptions() {
        return JSON.parse(localStorage.getItem('prescriptions') || '[]');
    }

    getPrescriptionsByPatient(patientId) {
        const prescriptions = this.getPrescriptions();
        return prescriptions.filter(p => p.patientId === patientId);
    }

    getPendingPrescriptions() {
        const prescriptions = this.getPrescriptions();
        return prescriptions.filter(p => p.status === 'pending');
    }

    fillPrescription(prescriptionId, pharmacyNotes) {
        const prescriptions = this.getPrescriptions();
        const index = prescriptions.findIndex(p => p.id === prescriptionId);
        if (index !== -1) {
            prescriptions[index].status = 'filled';
            prescriptions[index].filledAt = new Date().toISOString();
            prescriptions[index].pharmacyNotes = pharmacyNotes;
            localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
            return prescriptions[index];
        }
        return null;
    }

    // Visit Notes Management
    saveVisitNote(patientId, assessment, nextSteps, labRequestId, prescriptionIds) {
        const notes = this.getVisitNotes();
        const note = {
            id: 'NOTE' + Date.now(),
            patientId,
            assessment,
            nextSteps,
            labRequestId,
            prescriptionIds: prescriptionIds || [],
            createdAt: new Date().toISOString(),
            doctorName: 'Dr. Emily Carter'
        };
        notes.push(note);
        localStorage.setItem('visitNotes', JSON.stringify(notes));
        return note;
    }

    getVisitNotes() {
        return JSON.parse(localStorage.getItem('visitNotes') || '[]');
    }

    getVisitNotesByPatient(patientId) {
        const notes = this.getVisitNotes();
        return notes.filter(n => n.patientId === patientId);
    }

    // Inventory Management
    getInventory() {
        return JSON.parse(localStorage.getItem('inventory') || '[]');
    }

    updateInventory(medicationId, quantity) {
        const inventory = this.getInventory();
        const index = inventory.findIndex(i => i.id === medicationId);
        if (index !== -1) {
            inventory[index].stock = Math.max(0, inventory[index].stock - quantity);
            if (inventory[index].stock < 50) {
                inventory[index].status = 'Low Stock';
            } else if (inventory[index].stock === 0) {
                inventory[index].status = 'Out of Stock';
            } else {
                inventory[index].status = 'In Stock';
            }
            localStorage.setItem('inventory', JSON.stringify(inventory));
            return inventory[index];
        }
        return null;
    }

    // Notification System
    createNotification(message, type = 'info') {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        const notification = {
            id: 'NOTIF' + Date.now(),
            message,
            type,
            read: false,
            createdAt: new Date().toISOString()
        };
        notifications.unshift(notification);
        // Keep only last 50 notifications
        if (notifications.length > 50) {
            notifications.splice(50);
        }
        localStorage.setItem('notifications', JSON.stringify(notifications));
        return notification;
    }

    getNotifications() {
        return JSON.parse(localStorage.getItem('notifications') || '[]');
    }

    markNotificationRead(notificationId) {
        const notifications = this.getNotifications();
        const index = notifications.findIndex(n => n.id === notificationId);
        if (index !== -1) {
            notifications[index].read = true;
            localStorage.setItem('notifications', JSON.stringify(notifications));
        }
    }

    // Utility Functions
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatDateShort(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit'
        });
    }
}

// Initialize global app instance
const app = new ClinicApp();

// Navigation helper
function navigateTo(page) {
    window.location.href = page;
}

// Show notification toast
function showNotification(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg text-white font-medium ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        type === 'info' ? 'bg-blue-500' : 'bg-yellow-500'
    }`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

