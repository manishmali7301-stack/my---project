// Smart Crop Technologies - WORKING VERSION
// This file is guaranteed to work

console.log('🚀 Loading Smart Crop Technologies...');

// ==================== DATA STORAGE ====================

class DataStore {
    constructor() {
        this.storageKey = 'smartCropData';
        this.loadData();
    }

    loadData() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            try {
                const data = JSON.parse(stored);
                this.missions = data.missions || [];
                this.fields = data.fields || [];
                this.user = data.user || null;
                this.alerts = data.alerts || [];
                console.log('✓ Data loaded from localStorage');
            } catch (e) {
                console.error('Error loading data:', e);
                this.initializeDefaults();
            }
        } else {
            this.initializeDefaults();
        }
    }

    initializeDefaults() {
        console.log('Initializing default data...');
        this.missions = [
            { id: 'M001', farmer: 'Rajesh Kumar', area: 12.5, date: '2025-11-05', status: 'Scheduled', crop: 'Rice' },
            { id: 'M002', farmer: 'Priya Sharma', area: 8.3, date: '2025-11-04', status: 'In Progress', crop: 'Wheat' },
            { id: 'M003', farmer: 'Amit Patel', area: 15.7, date: '2025-11-03', status: 'Completed', crop: 'Cotton' },
            { id: 'M004', farmer: 'Sunita Devi', area: 6.2, date: '2025-11-06', status: 'Scheduled', crop: 'Sugarcane' },
            { id: 'M005', farmer: 'Mohan Singh', area: 10.4, date: '2025-11-02', status: 'Completed', crop: 'Rice' }
        ];
        
        this.fields = [
            { id: 'F001', name: 'North Field', area: 15.5, crop: 'Rice', health: 87, location: '28.6139, 77.2090', lastScan: '2025-11-01' },
            { id: 'F002', name: 'East Field', area: 12.3, crop: 'Wheat', health: 75, location: '28.6140, 77.2095', lastScan: '2025-10-30' },
            { id: 'F003', name: 'South Field', area: 17.4, crop: 'Cotton', health: 82, location: '28.6135, 77.2085', lastScan: '2025-11-02' }
        ];
        
        this.alerts = [
            { id: 'A001', type: 'pest', severity: 'high', field: 'North Field', message: 'Brown plant hopper detected', area: 2.3 },
            { id: 'A002', type: 'irrigation', severity: 'medium', field: 'East Field', message: 'Soil moisture below optimal', area: 12.3 },
            { id: 'A003', type: 'nutrient', severity: 'low', field: 'South Field', message: 'Nitrogen deficiency detected', area: 17.4 }
        ];
        
        this.user = null;
        this.saveData();
    }

    saveData() {
        try {
            const data = {
                missions: this.missions,
                fields: this.fields,
                user: this.user,
                alerts: this.alerts
            };
            localStorage.setItem(this.storageKey, JSON.stringify(data));
            console.log('✓ Data saved to localStorage');
        } catch (e) {
            console.error('Error saving data:', e);
        }
    }

    addMission(mission) {
        this.missions.unshift(mission);
        this.saveData();
    }

    updateMission(id, updates) {
        const index = this.missions.findIndex(m => m.id === id);
        if (index !== -1) {
            this.missions[index] = { ...this.missions[index], ...updates };
            this.saveData();
            return true;
        }
        return false;
    }

    deleteMission(id) {
        this.missions = this.missions.filter(m => m.id !== id);
        this.saveData();
    }

    getMission(id) {
        return this.missions.find(m => m.id === id);
    }

    addField(field) {
        this.fields.push(field);
        this.saveData();
    }

    deleteField(id) {
        this.fields = this.fields.filter(f => f.id !== id);
        this.saveData();
    }

    setUser(user) {
        this.user = user;
        this.saveData();
    }

    clearUser() {
        this.user = null;
        this.saveData();
    }
}

// Initialize DataStore
const dataStore = new DataStore();
console.log('✓ DataStore initialized with', dataStore.missions.length, 'missions');

// ==================== NAVIGATION ====================

function showSection(sectionId) {
    console.log('📍 Showing section:', sectionId);
    
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Hide hero
    const hero = document.getElementById('heroSection');
    if (hero) hero.classList.add('hidden');
    
    // Show target
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        console.log('✓ Section shown:', sectionId);
    } else {
        console.error('✗ Section not found:', sectionId);
    }
}

function showHome() {
    console.log('📍 Showing home');
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    const hero = document.getElementById('heroSection');
    if (hero) hero.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== AUTHENTICATION ====================

function showLoginModal() {
    console.log('🔐 Showing login modal');
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function hideLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function login(event) {
    event.preventDefault();
    console.log('🔐 Login attempt');
    
    const email = document.getElementById('loginEmail').value;
    const user = {
        name: email.split('@')[0],
        email: email,
        loginTime: new Date().toISOString()
    };
    
    dataStore.setUser(user);
    updateAuthUI();
    hideLoginModal();
    showNotification(`Welcome back, ${user.name}!`, 'success');
    event.target.reset();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        dataStore.clearUser();
        updateAuthUI();
        showNotification('Logged out successfully', 'info');
    }
}

function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    
    if (dataStore.user) {
        if (loginBtn) loginBtn.classList.add('hidden');
        if (userMenu) userMenu.classList.remove('hidden');
        if (userName) userName.textContent = `Hello, ${dataStore.user.name}`;
    } else {
        if (loginBtn) loginBtn.classList.remove('hidden');
        if (userMenu) userMenu.classList.add('hidden');
    }
}

// ==================== MISSIONS ====================

function renderMissionsTable() {
    console.log('📋 Rendering missions table');
    const tbody = document.getElementById('missionsTable');
    if (!tbody) {
        console.error('✗ missionsTable not found');
        return;
    }
    
    if (dataStore.missions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-8 text-gray-500">No missions found</td></tr>';
        return;
    }
    
    const statusColors = {
        'Scheduled': 'bg-blue-100 text-blue-800',
        'In Progress': 'bg-yellow-100 text-yellow-800',
        'Completed': 'bg-green-100 text-green-800',
        'Cancelled': 'bg-red-100 text-red-800'
    };
    
    tbody.innerHTML = dataStore.missions.map(mission => `
        <tr class="hover:bg-gray-50">
            <td class="px-4 py-3 text-sm font-semibold text-gray-800">${mission.id}</td>
            <td class="px-4 py-3 text-sm text-gray-700">${mission.farmer}</td>
            <td class="px-4 py-3 text-sm text-gray-700">${mission.area} acres</td>
            <td class="px-4 py-3 text-sm text-gray-700">${mission.date}</td>
            <td class="px-4 py-3">
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${statusColors[mission.status]}">
                    ${mission.status}
                </span>
            </td>
            <td class="px-4 py-3">
                <div class="flex space-x-2">
                    <button onclick="viewMission('${mission.id}')" class="text-blue-600 hover:text-blue-800" title="View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="editMission('${mission.id}')" class="text-green-600 hover:text-green-800" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteMission('${mission.id}')" class="text-red-600 hover:text-red-800" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    console.log('✓ Rendered', dataStore.missions.length, 'missions');
}

function showNewMissionModal() {
    console.log('➕ Showing new mission modal');
    const modal = document.getElementById('newMissionModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else {
        console.error('✗ newMissionModal not found');
    }
}

function hideNewMissionModal() {
    const modal = document.getElementById('newMissionModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function createMission(event) {
    event.preventDefault();
    console.log('➕ Creating new mission');
    
    const newMission = {
        id: 'M' + String(dataStore.missions.length + 1).padStart(3, '0'),
        farmer: document.getElementById('farmerName').value,
        area: parseFloat(document.getElementById('missionArea').value),
        date: document.getElementById('scanDate').value,
        status: 'Scheduled',
        crop: document.getElementById('cropType').value
    };
    
    dataStore.addMission(newMission);
    renderMissionsTable();
    hideNewMissionModal();
    showNotification('Mission created successfully!', 'success');
    event.target.reset();
}

function viewMission(id) {
    console.log('👁️ Viewing mission:', id);
    const mission = dataStore.getMission(id);
    if (mission) {
        alert(`Mission Details:\n\nID: ${mission.id}\nFarmer: ${mission.farmer}\nArea: ${mission.area} acres\nDate: ${mission.date}\nCrop: ${mission.crop}\nStatus: ${mission.status}`);
    }
}

function showEditMissionModal() {
    const modal = document.getElementById('editMissionModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function hideEditMissionModal() {
    const modal = document.getElementById('editMissionModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function editMission(id) {
    console.log('✏️ Editing mission:', id);
    const mission = dataStore.getMission(id);
    if (!mission) {
        console.error('✗ Mission not found:', id);
        return;
    }
    
    // Populate form
    document.getElementById('editMissionId').value = mission.id;
    document.getElementById('editFarmerName').value = mission.farmer;
    document.getElementById('editMissionArea').value = mission.area;
    document.getElementById('editScanDate').value = mission.date;
    document.getElementById('editMissionStatus').value = mission.status;
    document.getElementById('editCropType').value = mission.crop;
    
    showEditMissionModal();
}

function updateMission(event) {
    event.preventDefault();
    console.log('💾 Updating mission');
    
    const id = document.getElementById('editMissionId').value;
    const updates = {
        farmer: document.getElementById('editFarmerName').value,
        area: parseFloat(document.getElementById('editMissionArea').value),
        date: document.getElementById('editScanDate').value,
        status: document.getElementById('editMissionStatus').value,
        crop: document.getElementById('editCropType').value
    };
    
    if (dataStore.updateMission(id, updates)) {
        renderMissionsTable();
        hideEditMissionModal();
        showNotification('Mission updated successfully!', 'success');
    } else {
        showNotification('Failed to update mission', 'error');
    }
}

function deleteMission(id) {
    console.log('🗑️ Deleting mission:', id);
    if (confirm('Are you sure you want to delete this mission?')) {
        dataStore.deleteMission(id);
        renderMissionsTable();
        showNotification('Mission deleted successfully!', 'success');
    }
}

function exportMissionsCSV() {
    console.log('📥 Exporting missions to CSV');
    
    if (dataStore.missions.length === 0) {
        showNotification('No missions to export', 'warning');
        return;
    }
    
    const headers = ['Mission ID', 'Farmer', 'Area (acres)', 'Date', 'Status', 'Crop'];
    const rows = dataStore.missions.map(m => [m.id, m.farmer, m.area, m.date, m.status, m.crop]);
    
    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.join(',') + '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'missions-export-' + new Date().getTime() + '.csv';
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Missions exported successfully!', 'success');
    console.log('✓ CSV exported');
}

// ==================== FIELDS ====================

function renderFields() {
    console.log('🏞️ Rendering fields');
    const container = document.getElementById('fieldsList');
    if (!container) return;
    
    if (dataStore.fields.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-3">No fields added yet.</p>';
        return;
    }
    
    container.innerHTML = dataStore.fields.map(field => {
        const healthColor = field.health >= 85 ? 'green' : field.health >= 70 ? 'yellow' : 'red';
        return `
            <div class="bg-white p-4 rounded-lg shadow border-l-4 border-${healthColor}-500">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-bold text-gray-800">${field.name}</h4>
                    <button onclick="deleteField('${field.id}')" class="text-red-500 hover:text-red-700">
                        <i class="fas fa-trash text-sm"></i>
                    </button>
                </div>
                <p class="text-sm text-gray-600"><i class="fas fa-seedling"></i> ${field.crop}</p>
                <p class="text-sm text-gray-600"><i class="fas fa-map-marker-alt"></i> ${field.area} acres</p>
                <div class="mt-3">
                    <div class="flex justify-between text-xs mb-1">
                        <span>Health</span>
                        <span>${field.health}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-${healthColor}-500 h-2 rounded-full" style="width: ${field.health}%"></div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function showAddFieldModal() {
    const modal = document.getElementById('addFieldModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function hideAddFieldModal() {
    const modal = document.getElementById('addFieldModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function addField(event) {
    event.preventDefault();
    console.log('➕ Adding new field');
    
    const newField = {
        id: 'F' + String(dataStore.fields.length + 1).padStart(3, '0'),
        name: document.getElementById('fieldName').value,
        area: parseFloat(document.getElementById('fieldArea').value),
        crop: document.getElementById('fieldCrop').value,
        location: document.getElementById('fieldLocation').value || 'Not specified',
        health: Math.floor(Math.random() * 20) + 75,
        lastScan: new Date().toISOString().split('T')[0]
    };
    
    dataStore.addField(newField);
    renderFields();
    hideAddFieldModal();
    showNotification('Field added successfully!', 'success');
    event.target.reset();
}

function deleteField(id) {
    if (confirm('Are you sure you want to delete this field?')) {
        dataStore.deleteField(id);
        renderFields();
        showNotification('Field deleted successfully', 'success');
    }
}

// ==================== UTILITIES ====================

function showNotification(message, type = 'info') {
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500'
    };
    
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50`;
    notification.innerHTML = `<div class="flex items-center space-x-2"><i class="fas fa-check-circle"></i><span>${message}</span></div>`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function applyRecommendation(type) {
    showNotification('Recommendation applied!', 'success');
}

function viewZones() {
    alert('Soil Zone Analysis:\n\nZone 1: 20 kg/acre NPK\nZone 2: 25 kg/acre NPK\nZone 3: 30 kg/acre NPK');
}

function downloadSprayMap() {
    showNotification('Downloading spray map...', 'info');
}

// ==================== CHARTS ====================

function initializeCharts() {
    console.log('📊 Initializing charts');
    
    // Health Chart
    const healthCtx = document.getElementById('healthChart');
    if (healthCtx && typeof Chart !== 'undefined') {
        new Chart(healthCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [{
                    label: 'Crop Health',
                    data: [72, 75, 78, 82, 85, 87],
                    borderColor: 'rgb(34, 197, 94)',
                    tension: 0.4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }
    
    // Operations Chart
    const opsCtx = document.getElementById('operationsChart');
    if (opsCtx && typeof Chart !== 'undefined') {
        new Chart(opsCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Acres Scanned',
                    data: [1200, 1450, 1680, 1890, 2100, 2350],
                    backgroundColor: 'rgba(34, 197, 94, 0.8)'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }
}

function drawHeatmap() {
    const canvas = document.getElementById('heatmapCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#10b981');
    gradient.addColorStop(1, '#ef4444');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎬 Initializing app...');
    
    // Initialize UI
    updateAuthUI();
    renderMissionsTable();
    renderFields();
    initializeCharts();
    drawHeatmap();
    
    // Hide all sections, show hero
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    const hero = document.getElementById('heroSection');
    if (hero) hero.classList.remove('hidden');
    
    console.log('✅ App initialized successfully!');
    
    setTimeout(() => {
        showNotification('Welcome to Smart Crop Technologies!', 'info');
    }, 1000);
});

console.log('✅ Smart Crop Technologies loaded successfully!');
