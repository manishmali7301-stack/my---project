// Smart Crop Technologies - Main Application Logic

// Sample mission data
let missions = [
    { id: 'M001', farmer: 'Rajesh Kumar', area: 12.5, date: '2025-11-05', status: 'Scheduled', crop: 'Rice' },
    { id: 'M002', farmer: 'Priya Sharma', area: 8.3, date: '2025-11-04', status: 'In Progress', crop: 'Wheat' },
    { id: 'M003', farmer: 'Amit Patel', area: 15.7, date: '2025-11-03', status: 'Completed', crop: 'Cotton' },
    { id: 'M004', farmer: 'Sunita Devi', area: 6.2, date: '2025-11-06', status: 'Scheduled', crop: 'Sugarcane' },
    { id: 'M005', farmer: 'Mohan Singh', area: 10.4, date: '2025-11-02', status: 'Completed', crop: 'Rice' }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    renderMissionsTable();
    drawHeatmap();
    
    // Show dashboard by default
    showSection('dashboard');
});

// Section navigation
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
}

// Initialize all charts
function initializeCharts() {
    // Health Trends Chart
    const healthCtx = document.getElementById('healthChart');
    if (healthCtx) {
        new Chart(healthCtx, {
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
    if (opsCtx) {
        new Chart(opsCtx, {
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

// Draw simulated NDVI heatmap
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
    
    // Add some variation patches (simulated stress areas)
    for (let i = 0; i < 15; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const radius = 20 + Math.random() * 40;
        const health = Math.random();
        
        const patchGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        
        if (health < 0.3) {
            // Stress area (red/yellow)
            patchGradient.addColorStop(0, 'rgba(239, 68, 68, 0.8)');
            patchGradient.addColorStop(1, 'rgba(239, 68, 68, 0)');
        } else if (health < 0.6) {
            // Moderate area (yellow/green)
            patchGradient.addColorStop(0, 'rgba(234, 179, 8, 0.7)');
            patchGradient.addColorStop(1, 'rgba(234, 179, 8, 0)');
        } else {
            // Healthy area (green)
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
    
    // Add some grid lines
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

// Render missions table
function renderMissionsTable() {
    const tbody = document.getElementById('missionsTable');
    if (!tbody) return;
    
    tbody.innerHTML = missions.map(mission => {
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

// Mission modal functions
function showNewMissionModal() {
    const modal = document.getElementById('newMissionModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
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
        id: 'M' + String(missions.length + 1).padStart(3, '0'),
        farmer: farmerName,
        area: parseFloat(area),
        date: date,
        status: 'Scheduled',
        crop: crop
    };
    
    missions.unshift(newMission);
    renderMissionsTable();
    hideNewMissionModal();
    
    // Reset form
    event.target.reset();
    
    // Show success message
    showNotification('Mission created successfully!', 'success');
}

function viewMission(id) {
    const mission = missions.find(m => m.id === id);
    if (mission) {
        alert(`Mission Details:\n\nID: ${mission.id}\nFarmer: ${mission.farmer}\nArea: ${mission.area} acres\nDate: ${mission.date}\nCrop: ${mission.crop}\nStatus: ${mission.status}`);
    }
}

function editMission(id) {
    showNotification('Edit functionality coming soon!', 'info');
}

function deleteMission(id) {
    if (confirm('Are you sure you want to delete this mission?')) {
        missions = missions.filter(m => m.id !== id);
        renderMissionsTable();
        showNotification('Mission deleted successfully!', 'success');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500'
    };
    
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300`;
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Simulate real-time updates
setInterval(() => {
    // Update random stats (simulated)
    const healthStat = document.querySelector('.text-3xl.font-bold.text-gray-800');
    if (healthStat && Math.random() > 0.7) {
        const currentHealth = parseInt(healthStat.textContent);
        const newHealth = Math.min(100, currentHealth + Math.floor(Math.random() * 3));
        healthStat.textContent = newHealth + '%';
    }
}, 5000);
