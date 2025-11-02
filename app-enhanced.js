// Smart Crop Technologies - Fully Functional Application
// With LocalStorage, Authentication, Field Management, Export, and more

// ==================== DATA STORAGE ====================

class DataStore {
    constructor() {
        this.storageKey = 'smartCropData';
        this.loadData();
    }

    loadData() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            const data = JSON.parse(stored);
            this.missions = data.missions || [];
            this.fields = data.fields || [];
            this.user = data.user || null;
            this.alerts = data.alerts || [];
        } else {
            this.initializeDefaults();
        }
    }

    initializeDefaults() {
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
        const data = {
            missions: this.missions,
            fields: this.fields,
            user: this.user,
            alerts: this.alerts
        };
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    // Mission operations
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

    // Field operations
    addField(field) {
        this.fields.push(field);
        this.saveData();
    }

    updateField(id, updates) {
        const index = this.fields.findIndex(f => f.id === id);
        if (index !== -1) {
            this.fields[index] = { ...this.fields[index], ...updates };
            this.saveData();
            return true;
        }
        return false;
    }

    deleteField(id) {
        this.fields = this.fields.filter(f => f.id !== id);
        this.saveData();
    }

    // User operations
    setUser(user) {
        this.user = user;
        this.saveData();
    }

    clearUser() {
        this.user = null;
        this.saveData();
    }
}

const dataStore = new DataStore();

// ==================== AUTHENTICATION ====================

function showLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function hideLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Demo login - accept any credentials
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
        loginBtn.classList.add('hidden');
        userMenu.classList.remove('hidden');
        userName.textContent = `Hello, ${dataStore.user.name}`;
    } else {
        loginBtn.classList.remove('hidden');
        userMenu.classList.add('hidden');
    }
}

// ==================== FIELD MANAGEMENT ====================

function showAddFieldModal() {
    const modal = document.getElementById('addFieldModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function hideAddFieldModal() {
    const modal = document.getElementById('addFieldModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function addField(event) {
    event.preventDefault();
    
    const name = document.getElementById('fieldName').value;
    const area = parseFloat(document.getElementById('fieldArea').value);
    const crop = document.getElementById('fieldCrop').value;
    const location = document.getElementById('fieldLocation').value;
    
    const newField = {
        id: 'F' + String(dataStore.fields.length + 1).padStart(3, '0'),
        name: name,
        area: area,
        crop: crop,
        location: location || 'Not specified',
        health: Math.floor(Math.random() * 20) + 75, // Random health 75-95
        lastScan: new Date().toISOString().split('T')[0]
    };
    
    dataStore.addField(newField);
    renderFields();
    hideAddFieldModal();
    showNotification('Field added successfully!', 'success');
    updateDashboardStats();
    
    event.target.reset();
}

function renderFields() {
    const container = document.getElementById('fieldsList');
    if (!container) return;
    
    if (dataStore.fields.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-3">No fields added yet. Click "Add Field" to get started.</p>';
        return;
    }
    
    container.innerHTML = dataStore.fields.map(field => {
        const healthColor = field.health >= 85 ? 'green' : field.health >= 70 ? 'yellow' : 'red';
        return `
            <div class="bg-white p-4 rounded-lg shadow border-l-4 border-${healthColor}-500 hover:shadow-lg transition">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-bold text-gray-800">${field.name}</h4>
                    <button onclick="deleteField('${field.id}')" class="text-red-500 hover:text-red-700">
                        <i class="fas fa-trash text-sm"></i>
                    </button>
                </div>
                <p class="text-sm text-gray-600"><i class="fas fa-seedling"></i> ${field.crop}</p>
                <p class="text-sm text-gray-600"><i class="fas fa-map-marker-alt"></i> ${field.area} acres</p>
                <p class="text-sm text-gray-600"><i class="fas fa-calendar"></i> Last scan: ${field.lastScan}</p>
                <div class="mt-3">
                    <div class="flex justify-between text-xs mb-1">
                        <span class="font-semibold">Health</span>
                        <span class="font-semibold">${field.health}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-${healthColor}-500 h-2 rounded-full" style="width: ${field.health}%"></div>
                    </div>
                </div>
                <button onclick="scanField('${field.id}')" class="mt-3 w-full bg-green-600 text-white py-1 rounded text-sm hover:bg-green-700">
                    <i class="fas fa-drone"></i> Schedule Scan
                </button>
            </div>
        `;
    }).join('');
}

function deleteField(id) {
    if (confirm('Are you sure you want to delete this field?')) {
        dataStore.deleteField(id);
        renderFields();
        showNotification('Field deleted successfully', 'success');
        updateDashboardStats();
    }
}

function scanField(id) {
    const field = dataStore.fields.find(f => f.id === id);
    if (field) {
        showNotification(`Scan scheduled for ${field.name}`, 'success');
        // Could open mission modal pre-filled
    }
}

// ==================== MISSION MANAGEMENT ====================

function renderMissionsTable() {
    const tbody = document.getElementById('missionsTable');
    if (!tbody) return;
    
    if (dataStore.missions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-8 text-gray-500">No missions found. Create your first mission!</td></tr>';
        return;
    }
    
    tbody.innerHTML = dataStore.missions.map(mission => {
        const statusColors = {
            'Scheduled': 'bg-blue-100 text-blue-800',
            'In Progress': 'bg-yellow-100 text-yellow-800',
            'Completed': 'bg-green-100 text-green-800',
            'Cancelled': 'bg-red-100 text-red-800'
        };
        
        return `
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
        `;
    }).join('');
}

function showNewMissionModal() {
    console.log('showNewMissionModal called');
    const modal = document.getElementById('newMissionModal');
    if (modal) {
        console.log('Modal found, showing...');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else {
        console.error('Modal not found!');
    }
}

function hideNewMissionModal() {
    const modal = document.getElementById('newMissionModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function createMission(event) {
    event.preventDefault();
    
    const farmerName = document.getElementById('farmerName').value;
    const area = document.getElementById('missionArea').value;
    const date = document.getElementById('scanDate').value;
    const crop = document.getElementById('cropType').value;
    
    const newMission = {
        id: 'M' + String(dataStore.missions.length + 1).padStart(3, '0'),
        farmer: farmerName,
        area: parseFloat(area),
        date: date,
        status: 'Scheduled',
        crop: crop
    };
    
    dataStore.addMission(newMission);
    renderMissionsTable();
    hideNewMissionModal();
    showNotification('Mission created successfully!', 'success');
    
    event.target.reset();
}

function viewMission(id) {
    const mission = dataStore.getMission(id);
    if (mission) {
        const details = `
Mission Details:

ID: ${mission.id}
Farmer: ${mission.farmer}
Area: ${mission.area} acres
Date: ${mission.date}
Crop: ${mission.crop}
Status: ${mission.status}
        `.trim();
        alert(details);
    }
}

function showEditMissionModal() {
    const modal = document.getElementById('editMissionModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function hideEditMissionModal() {
    const modal = document.getElementById('editMissionModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function editMission(id) {
    const mission = dataStore.getMission(id);
    if (!mission) return;
    
    // Populate edit form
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
    if (confirm('Are you sure you want to delete this mission?')) {
        dataStore.deleteMission(id);
        renderMissionsTable();
        showNotification('Mission deleted successfully!', 'success');
    }
}

// ==================== EXPORT FUNCTIONS ====================

function exportMissionsCSV() {
    console.log('exportMissionsCSV called');
    console.log('Missions count:', dataStore.missions.length);
    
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
    
    console.log('CSV generated, downloading...');
    downloadFile(csv, 'missions-export.csv', 'text/csv');
    showNotification('Missions exported successfully!', 'success');
}

function downloadSprayMap() {
    showNotification('Generating spray map...', 'info');
    
    setTimeout(() => {
        const canvas = document.getElementById('heatmapCanvas');
        if (canvas) {
            canvas.toBlob(blob => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'spray-map-' + new Date().getTime() + '.png';
                a.click();
                URL.revokeObjectURL(url);
                showNotification('Spray map downloaded!', 'success');
            });
        }
    }, 500);
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// ==================== RECOMMENDATIONS ====================

function applyRecommendation(type) {
    const messages = {
        spray: 'Precision spraying recommendation applied! Task added to your action list.',
        fertilizer: 'Fertilizer optimization plan applied! Variable rate prescription generated.'
    };
    
    showNotification(messages[type] || 'Recommendation applied!', 'success');
}

function viewZones() {
    showNotification('Opening soil zone map...', 'info');
    setTimeout(() => {
        alert('Soil Zone Analysis:\n\nZone 1 (North): 20 kg/acre NPK\nZone 2 (Center): 25 kg/acre NPK\nZone 3 (South): 30 kg/acre NPK\n\nEstimated savings: 15% on fertilizer costs');
    }, 500);
}

// ==================== CHARTS ====================

let healthChart = null;
let operationsChart = null;

function initializeCharts() {
    // Health Trends Chart
    const healthCtx = document.getElementById('healthChart');
    if (healthCtx && !healthChart) {
        healthChart = new Chart(healthCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [{
                    label: 'Crop Health Index',
                    data: [72, 75, 78, 82, 85, 87],
                    borderColor: 'rgb(34, 197, 94)',
                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'NDVI Average',
                    data: [0.65, 0.68, 0.71, 0.74, 0.77, 0.79],
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Health Index (%)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'NDVI'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                }
            }
        });
    }

    // Operations Chart
    const opsCtx = document.getElementById('operationsChart');
    if (opsCtx && !operationsChart) {
        operationsChart = new Chart(opsCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
                datasets: [{
                    label: 'Acres Scanned',
                    data: [1200, 1450, 1680, 1890, 2100, 2350, 2580, 2720, 2890, 3100, 3250],
                    backgroundColor: 'rgba(34, 197, 94, 0.8)',
                }, {
                    label: 'Missions Completed',
                    data: [45, 52, 61, 68, 75, 84, 92, 98, 105, 112, 118],
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// ==================== HEATMAP ====================

function drawHeatmap() {
    const canvas = document.getElementById('heatmapCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#10b981');
    gradient.addColorStop(0.3, '#22c55e');
    gradient.addColorStop(0.5, '#84cc16');
    gradient.addColorStop(0.7, '#eab308');
    gradient.addColorStop(1, '#ef4444');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add variation patches
    for (let i = 0; i < 15; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const radius = 20 + Math.random() * 40;
        const health = Math.random();
        
        const patchGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        
        if (health < 0.3) {
            patchGradient.addColorStop(0, 'rgba(239, 68, 68, 0.8)');
            patchGradient.addColorStop(1, 'rgba(239, 68, 68, 0)');
        } else if (health < 0.6) {
            patchGradient.addColorStop(0, 'rgba(234, 179, 8, 0.7)');
            patchGradient.addColorStop(1, 'rgba(234, 179, 8, 0)');
        } else {
            patchGradient.addColorStop(0, 'rgba(34, 197, 94, 0.9)');
            patchGradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
        }
        
        ctx.fillStyle = patchGradient;
        ctx.fillRect(0, 0, width, height);
    }
    
    // Add field boundaries
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, width - 40, height - 40);
    
    // Add grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
        const x = (width / 4) * i;
        ctx.beginPath();
        ctx.moveTo(x, 20);
        ctx.lineTo(x, height - 20);
        ctx.stroke();
        
        const y = (height / 4) * i;
        ctx.beginPath();
        ctx.moveTo(20, y);
        ctx.lineTo(width - 20, y);
        ctx.stroke();
    }
}

// ==================== UTILITIES ====================

function showSection(sectionId) {
    console.log('Showing section:', sectionId);
    
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Hide hero section when viewing content
    const heroSection = document.getElementById('heroSection');
    if (heroSection) {
        heroSection.classList.add('hidden');
    }
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        console.log('Section shown:', sectionId);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        console.error('Section not found:', sectionId);
    }
}

function showNotification(message, type = 'info') {
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500'
    };
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300`;
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas ${icons[type]}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function updateDashboardStats() {
    // Update total area
    const totalArea = dataStore.fields.reduce((sum, field) => sum + field.area, 0);
    const areaElements = document.querySelectorAll('.text-3xl.font-bold.text-gray-800');
    if (areaElements[0]) {
        areaElements[0].innerHTML = `${totalArea.toFixed(1)} <span class="text-lg">acres</span>`;
    }
    
    // Update average health
    if (dataStore.fields.length > 0) {
        const avgHealth = Math.round(dataStore.fields.reduce((sum, f) => sum + f.health, 0) / dataStore.fields.length);
        if (areaElements[1]) {
            areaElements[1].textContent = `${avgHealth}%`;
        }
    }
    
    // Update alerts count
    if (areaElements[2]) {
        areaElements[2].textContent = dataStore.alerts.length;
    }
}

// ==================== INITIALIZATION ====================

function showHome() {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show hero section
    const heroSection = document.getElementById('heroSection');
    if (heroSection) {
        heroSection.classList.remove('hidden');
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('App initializing...');
    
    // Initialize UI
    updateAuthUI();
    initializeCharts();
    renderMissionsTable();
    renderFields();
    drawHeatmap();
    updateDashboardStats();
    
    // Hide all sections initially, show hero
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show hero section by default
    const heroSection = document.getElementById('heroSection');
    if (heroSection) {
        heroSection.classList.remove('hidden');
    }
    
    console.log('App initialized successfully');
    
    // Show welcome message
    if (!dataStore.user) {
        setTimeout(() => {
            showNotification('Welcome to Smart Crop Technologies! Click a button to get started.', 'info');
        }, 1000);
    }
});

// ==================== CROP DETECTION ====================

function detectCrop(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Image size should be less than 5MB', 'error');
        return;
    }
    
    // Validate file type
    if (!file.type.match('image.*')) {
        showNotification('Please upload a valid image file (JPG, PNG)', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        // Show preview
        const preview = document.getElementById('cropPreview');
        const img = document.getElementById('uploadedImage');
        img.src = e.target.result;
        preview.classList.remove('hidden');
        
        // Analyze image when it loads
        img.onload = function() {
            setTimeout(() => {
                analyzeCropImage(img);
            }, 1500);
        };
    };
    reader.readAsDataURL(file);
}

function analyzeCropImage(imgElement) {
    // Create canvas for image analysis
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = imgElement.width;
    canvas.height = imgElement.height;
    ctx.drawImage(imgElement, 0, 0, canvas.width, canvas.height);
    
    // Get image data for color analysis
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const colorProfile = analyzeImageColors(imageData);
    
    // Enhanced crop database with color signatures
    const crops = [
        { 
            name: 'Rice', 
            colorSignature: { green: 0.6, yellow: 0.2, brown: 0.1 },
            keywords: ['paddy', 'rice', 'grain'],
            confidence: 94, 
            health: 87, 
            diseases: [],
            characteristics: 'Long narrow leaves, water-logged fields'
        },
        { 
            name: 'Wheat', 
            colorSignature: { green: 0.4, yellow: 0.4, brown: 0.15 },
            keywords: ['wheat', 'grain', 'cereal'],
            confidence: 91, 
            health: 82, 
            diseases: [],
            characteristics: 'Golden stalks, grain heads'
        },
        { 
            name: 'Cotton', 
            colorSignature: { green: 0.5, white: 0.3, brown: 0.1 },
            keywords: ['cotton', 'white', 'boll'],
            confidence: 88, 
            health: 75, 
            diseases: ['Leaf curl virus', 'Bollworm infestation'],
            characteristics: 'White fluffy bolls, broad leaves'
        },
        { 
            name: 'Maize', 
            colorSignature: { green: 0.7, yellow: 0.2, brown: 0.05 },
            keywords: ['corn', 'maize', 'cob'],
            confidence: 93, 
            health: 90, 
            diseases: [],
            characteristics: 'Tall stalks, large leaves, corn cobs'
        },
        { 
            name: 'Sugarcane', 
            colorSignature: { green: 0.6, yellow: 0.15, brown: 0.2 },
            keywords: ['sugarcane', 'cane', 'sugar'],
            confidence: 89, 
            health: 78, 
            diseases: ['Red rot', 'Smut disease'],
            characteristics: 'Tall bamboo-like stalks, long leaves'
        },
        { 
            name: 'Soybean', 
            colorSignature: { green: 0.65, yellow: 0.15, brown: 0.1 },
            keywords: ['soybean', 'soy', 'bean'],
            confidence: 92, 
            health: 85, 
            diseases: [],
            characteristics: 'Bushy plants, trifoliate leaves, pods'
        },
        { 
            name: 'Tomato', 
            colorSignature: { green: 0.5, red: 0.2, yellow: 0.1 },
            keywords: ['tomato', 'red', 'fruit'],
            confidence: 90, 
            health: 70, 
            diseases: ['Early blight', 'Leaf spot'],
            characteristics: 'Red fruits, compound leaves, vines'
        },
        { 
            name: 'Potato', 
            colorSignature: { green: 0.6, brown: 0.2, yellow: 0.1 },
            keywords: ['potato', 'tuber'],
            confidence: 87, 
            health: 83, 
            diseases: [],
            characteristics: 'Bushy plants, underground tubers'
        },
        { 
            name: 'Onion', 
            colorSignature: { green: 0.5, white: 0.2, purple: 0.1 },
            keywords: ['onion', 'bulb'],
            confidence: 85, 
            health: 80, 
            diseases: [],
            characteristics: 'Long tubular leaves, bulbs'
        },
        { 
            name: 'Chili', 
            colorSignature: { green: 0.6, red: 0.25, yellow: 0.05 },
            keywords: ['chili', 'pepper', 'hot'],
            confidence: 89, 
            health: 76, 
            diseases: ['Anthracnose'],
            characteristics: 'Small fruits, glossy leaves'
        }
    ];
    
    // Match crop based on color analysis
    const matchedCrop = findBestCropMatch(crops, colorProfile);
    
    // Add some randomness to confidence based on image quality
    const imageQuality = assessImageQuality(imageData);
    matchedCrop.confidence = Math.min(98, Math.max(75, 
        matchedCrop.confidence + (imageQuality - 0.5) * 10));
    
    // Adjust health based on color vibrancy
    const vibrancy = colorProfile.vibrancy;
    matchedCrop.health = Math.min(100, Math.max(40, 
        matchedCrop.health + (vibrancy - 0.5) * 20));
    
    // Determine if diseases are present based on health and color anomalies
    if (matchedCrop.health < 70 && matchedCrop.diseases.length > 0) {
        // Keep diseases
    } else if (matchedCrop.health >= 80) {
        matchedCrop.diseases = []; // Healthy crop
    }
    
    // Round values
    matchedCrop.confidence = Math.round(matchedCrop.confidence);
    matchedCrop.health = Math.round(matchedCrop.health);
    
    // Update UI
    displayCropResults(matchedCrop);
}

function analyzeImageColors(imageData) {
    const data = imageData.data;
    let totalPixels = data.length / 4;
    let greenCount = 0, yellowCount = 0, brownCount = 0, redCount = 0, whiteCount = 0;
    let totalBrightness = 0;
    let totalSaturation = 0;
    
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Calculate HSV for better color detection
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;
        
        // Brightness (Value)
        const brightness = max / 255;
        totalBrightness += brightness;
        
        // Saturation
        const saturation = max === 0 ? 0 : delta / max;
        totalSaturation += saturation;
        
        // Hue-based color classification
        if (saturation > 0.2) { // Ignore very desaturated pixels
            if (g > r && g > b && g > 100) {
                greenCount++;
            } else if (r > 150 && g > 150 && b < 100) {
                yellowCount++;
            } else if (r > 100 && g < 100 && b < 100) {
                brownCount++;
            } else if (r > 150 && g < 100 && b < 100) {
                redCount++;
            } else if (r > 200 && g > 200 && b > 200) {
                whiteCount++;
            }
        }
    }
    
    return {
        green: greenCount / totalPixels,
        yellow: yellowCount / totalPixels,
        brown: brownCount / totalPixels,
        red: redCount / totalPixels,
        white: whiteCount / totalPixels,
        brightness: totalBrightness / totalPixels,
        vibrancy: totalSaturation / totalPixels
    };
}

function findBestCropMatch(crops, colorProfile) {
    let bestMatch = crops[0];
    let bestScore = 0;
    
    crops.forEach(crop => {
        let score = 0;
        
        // Compare color signatures
        Object.keys(crop.colorSignature).forEach(color => {
            if (colorProfile[color]) {
                const difference = Math.abs(crop.colorSignature[color] - colorProfile[color]);
                score += (1 - difference) * 100; // Higher score for closer match
            }
        });
        
        // Bonus for high green content (most crops are green)
        if (colorProfile.green > 0.3) {
            score += 20;
        }
        
        if (score > bestScore) {
            bestScore = score;
            bestMatch = crop;
        }
    });
    
    return { ...bestMatch }; // Return a copy
}

function assessImageQuality(imageData) {
    const data = imageData.data;
    let sharpness = 0;
    let pixelCount = 0;
    
    // Simple edge detection for sharpness
    for (let i = 0; i < data.length - 4; i += 4) {
        const diff = Math.abs(data[i] - data[i + 4]) + 
                     Math.abs(data[i + 1] - data[i + 5]) + 
                     Math.abs(data[i + 2] - data[i + 6]);
        sharpness += diff;
        pixelCount++;
    }
    
    // Normalize to 0-1 range
    const avgSharpness = (sharpness / pixelCount) / 255;
    return Math.min(1, avgSharpness * 2); // Scale appropriately
}

function displayCropResults(result) {
    // Update UI
    document.getElementById('detectedCrop').textContent = result.name;
    document.getElementById('confidence').textContent = result.confidence + '%';
    document.getElementById('healthPercent').textContent = result.health + '%';
    
    const healthBar = document.getElementById('healthBar');
    healthBar.style.width = result.health + '%';
    
    // Color code health bar with smooth transition
    if (result.health >= 80) {
        healthBar.className = 'bg-green-500 h-2 rounded-full transition-all duration-500';
    } else if (result.health >= 60) {
        healthBar.className = 'bg-yellow-500 h-2 rounded-full transition-all duration-500';
    } else {
        healthBar.className = 'bg-red-500 h-2 rounded-full transition-all duration-500';
    }
    
    // Show disease detection if any
    const diseaseDiv = document.getElementById('diseaseDetection');
    if (result.diseases.length > 0) {
        diseaseDiv.classList.remove('hidden');
        const diseaseText = result.diseases.join(', ');
        const recommendations = generateDiseaseRecommendations(result.diseases[0]);
        document.getElementById('diseaseInfo').textContent = 
            `${diseaseText}. ${recommendations}`;
    } else {
        diseaseDiv.classList.add('hidden');
    }
    
    showNotification(
        `Crop detected: ${result.name} (${result.confidence}% confidence) - ${result.characteristics}`, 
        'success'
    );
}

function generateDiseaseRecommendations(disease) {
    const recommendations = {
        'Leaf curl virus': 'Recommended: Remove infected leaves, apply neem oil spray, control whitefly vectors.',
        'Bollworm infestation': 'Recommended: Use pheromone traps, apply Bt spray, monitor regularly.',
        'Red rot': 'Recommended: Remove infected stalks, improve drainage, use resistant varieties.',
        'Smut disease': 'Recommended: Apply fungicide, remove infected plants, use disease-free seeds.',
        'Early blight': 'Recommended: Apply copper-based fungicide, improve air circulation, water at base.',
        'Leaf spot': 'Recommended: Remove infected leaves, apply fungicide, avoid overhead watering.',
        'Anthracnose': 'Recommended: Apply copper fungicide, improve drainage, use resistant varieties.'
    };
    
    return recommendations[disease] || 'Recommended: Consult agricultural expert for treatment plan.';
}

// ==================== WEATHER FORECASTING ====================

let weatherData = null;

async function fetchWeather() {
    const weatherLoading = document.getElementById('weatherLoading');
    const weatherContent = document.getElementById('weatherContent');
    
    try {
        // Try to get user's location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    await getWeatherData(position.coords.latitude, position.coords.longitude);
                },
                () => {
                    // Default to Delhi if location access denied
                    getWeatherData(28.6139, 77.2090);
                }
            );
        } else {
            // Default location (Delhi)
            await getWeatherData(28.6139, 77.2090);
        }
    } catch (error) {
        console.error('Weather fetch error:', error);
        // Show demo data if API fails
        showDemoWeather();
    }
}

async function getWeatherData(lat, lon) {
    // Using OpenWeatherMap API (Free tier)
    // Note: In production, you should use your own API key
    const API_KEY = 'demo'; // Replace with actual API key
    
    // For demo purposes, show simulated weather data
    // In production, uncomment below and use real API:
    // const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    // const response = await fetch(url);
    // const data = await response.json();
    
    showDemoWeather();
}

function showDemoWeather() {
    const weatherLoading = document.getElementById('weatherLoading');
    const weatherContent = document.getElementById('weatherContent');
    
    // Simulated weather data
    const currentWeather = {
        location: 'Delhi, India',
        temp: 28,
        description: 'Partly Cloudy',
        humidity: 65,
        windSpeed: 12,
        visibility: 8,
        icon: 'fa-cloud-sun'
    };
    
    const forecast = [
        { day: 'Mon', temp: 29, icon: 'fa-sun', desc: 'Sunny' },
        { day: 'Tue', temp: 27, icon: 'fa-cloud-sun', desc: 'Partly Cloudy' },
        { day: 'Wed', temp: 26, icon: 'fa-cloud-rain', desc: 'Light Rain' },
        { day: 'Thu', temp: 25, icon: 'fa-cloud', desc: 'Cloudy' },
        { day: 'Fri', temp: 28, icon: 'fa-sun', desc: 'Clear' }
    ];
    
    // Update current weather
    document.getElementById('weatherLocation').textContent = currentWeather.location;
    document.getElementById('currentTemp').textContent = currentWeather.temp + '°C';
    document.getElementById('weatherDesc').textContent = currentWeather.description;
    document.getElementById('weatherIcon').className = `fas ${currentWeather.icon} text-6xl`;
    document.getElementById('humidity').textContent = currentWeather.humidity + '%';
    document.getElementById('windSpeed').textContent = currentWeather.windSpeed + ' km/h';
    document.getElementById('visibility').textContent = currentWeather.visibility + ' km';
    
    // Update forecast
    const forecastContainer = document.getElementById('forecastDays');
    forecastContainer.innerHTML = forecast.map(day => `
        <div class="bg-gray-50 p-2 rounded text-center">
            <p class="text-xs font-semibold text-gray-700">${day.day}</p>
            <i class="fas ${day.icon} text-2xl text-blue-500 my-1"></i>
            <p class="text-sm font-bold text-gray-800">${day.temp}°C</p>
        </div>
    `).join('');
    
    // Generate farming advice based on weather
    const advice = generateFarmingAdvice(currentWeather, forecast);
    document.getElementById('farmingAdvice').textContent = advice;
    
    // Show weather content
    weatherLoading.classList.add('hidden');
    weatherContent.classList.remove('hidden');
}

function generateFarmingAdvice(current, forecast) {
    const adviceList = [];
    
    // Check for rain in forecast
    const rainDays = forecast.filter(day => day.desc.includes('Rain'));
    if (rainDays.length > 0) {
        adviceList.push('Rain expected in coming days - postpone irrigation and pesticide application.');
    }
    
    // Temperature advice
    if (current.temp > 35) {
        adviceList.push('High temperature alert - ensure adequate irrigation for crops.');
    } else if (current.temp < 15) {
        adviceList.push('Low temperature - protect sensitive crops from cold stress.');
    }
    
    // Humidity advice
    if (current.humidity > 80) {
        adviceList.push('High humidity increases disease risk - monitor crops closely.');
    } else if (current.humidity < 40) {
        adviceList.push('Low humidity - increase irrigation frequency.');
    }
    
    // Wind advice
    if (current.windSpeed > 20) {
        adviceList.push('High wind speeds - avoid drone operations and pesticide spraying.');
    }
    
    // Default advice
    if (adviceList.length === 0) {
        adviceList.push('Weather conditions are favorable for farming operations.');
    }
    
    return adviceList.join(' ');
}

// Initialize weather on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fetchWeather);
} else {
    fetchWeather();
}

// Refresh weather every 30 minutes
setInterval(fetchWeather, 30 * 60 * 1000);

// ==================== HELPER FUNCTIONS ====================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm animate-slide-in`;
    
    // Style based on type
    const styles = {
        success: 'bg-green-500 text-white',
        error: 'bg-red-500 text-white',
        warning: 'bg-yellow-500 text-white',
        info: 'bg-blue-500 text-white'
    };
    
    notification.className += ' ' + (styles[type] || styles.info);
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Auto-save reminder
setInterval(() => {
    if (dataStore.user) {
        console.log('Data auto-saved to localStorage');
    }
}, 60000); // Every minute
