// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initSidebar();
    initNavigation();
    initCharts();
    initSettings();
    initAnimations();
});

// Sidebar Toggle
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });
}

// Page Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.sidebar-nav li');
    const pageContents = document.querySelectorAll('.page-content');
    const pageTitle = document.getElementById('pageTitle');
    
    const pageTitles = {
        'dashboard': 'Dashboard',
        'users': 'Users',
        'analytics': 'Analytics',
        'products': 'Products',
        'orders': 'Orders',
        'messages': 'Messages',
        'settings': 'Settings'
    };
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            
            // Update navigation
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update page content
            pageContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === page) {
                    content.classList.add('active');
                }
            });
            
            // Update page title
            pageTitle.textContent = pageTitles[page] || 'Dashboard';
            
            // Initialize charts when analytics page is shown
            if (page === 'analytics') {
                setTimeout(() => initAnalyticsChart(), 100);
            }
        });
    });
}

// Chart.js Configuration
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#718096';

// Initialize Main Charts
function initCharts() {
    initRevenueChart();
    initTrafficChart();
}

// Revenue Chart
function initRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    // Destroy existing chart if it exists
    const existingChart = Chart.getChart(ctx);
    if (existingChart) {
        existingChart.destroy();
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Revenue',
                data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1a1a2e',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return '$' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    border: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    border: {
                        display: false
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value / 1000 + 'k';
                        }
                    }
                }
            }
        }
    });
}

// Traffic Chart (Doughnut)
function initTrafficChart() {
    const ctx = document.getElementById('trafficChart');
    if (!ctx) return;
    
    const existingChart = Chart.getChart(ctx);
    if (existingChart) {
        existingChart.destroy();
    }
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Direct', 'Social', 'Referral', 'Organic'],
            datasets: [{
                data: [35, 25, 20, 20],
                backgroundColor: [
                    '#667eea',
                    '#f093fb',
                    '#4facfe',
                    '#43e97b'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: '#1a1a2e',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    cornerRadius: 8
                }
            }
        }
    });
}

// Analytics Chart
function initAnalyticsChart() {
    const ctx = document.getElementById('analyticsChart');
    if (!ctx) return;
    
    const existingChart = Chart.getChart(ctx);
    if (existingChart) {
        existingChart.destroy();
    }
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [
                {
                    label: 'Page Views',
                    data: [45000, 52000, 48000, 61000, 55000, 67000, 72000],
                    backgroundColor: '#667eea',
                    borderRadius: 8,
                    borderSkipped: false
                },
                {
                    label: 'Unique Visitors',
                    data: [28000, 31000, 29000, 38000, 35000, 42000, 45000],
                    backgroundColor: '#f093fb',
                    borderRadius: 8,
                    borderSkipped: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: '#1a1a2e',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    cornerRadius: 8,
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    border: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    border: {
                        display: false
                    },
                    ticks: {
                        callback: function(value) {
                            return value / 1000 + 'k';
                        }
                    }
                }
            }
        }
    });
}

// Settings Tab Navigation
function initSettings() {
    const settingsTabs = document.querySelectorAll('.settings-tab');
    const settingsPanels = document.querySelectorAll('.settings-panel');
    
    settingsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            
            // Update tabs
            settingsTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update panels
            settingsPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === tabId) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// Chart Time Period Buttons
document.querySelectorAll('.chart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Update active state
        document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Update chart data based on selection
        const period = this.textContent.toLowerCase();
        updateRevenueChart(period);
    });
});

function updateRevenueChart(period) {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    const chart = Chart.getChart(ctx);
    if (!chart) return;
    
    let data;
    let labels;
    
    switch(period) {
        case 'week':
            labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            data = [12000, 19000, 15000, 25000, 22000, 30000, 28000];
            break;
        case 'month':
            labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            data = [65000, 72000, 68000, 85000];
            break;
        case 'year':
            labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            data = [180000, 195000, 210000, 225000, 198000, 245000, 268000, 252000, 289000, 276000, 310000, 345000];
            break;
    }
    
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.update();
}

// Dark Mode Toggle
const darkModeBtn = document.querySelector('.header-btn:nth-child(3)');
if (darkModeBtn) {
    darkModeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        darkModeBtn.querySelector('i').classList.toggle('fa-moon');
        darkModeBtn.querySelector('i').classList.toggle('fa-sun');
    });
}

// Message Item Click
document.querySelectorAll('.message-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.message-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// Notification Button Click
const notificationBtn = document.querySelector('.notification-btn');
if (notificationBtn) {
    notificationBtn.addEventListener('click', function() {
        // Show notification dropdown (placeholder)
        console.log('Notification clicked');
    });
}

// Search Functionality
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        // Add search functionality here
        console.log('Searching for:', searchTerm);
    });
}

// Table Row Hover Effect
document.querySelectorAll('.data-table tbody tr').forEach(row => {
    row.addEventListener('click', function() {
        // Handle row click
    });
});

// Initialize Animations
function initAnimations() {
    // Add animation classes when elements come into view
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stat-card, .product-card, .order-card').forEach(el => {
        observer.observe(el);
    });
}

// Export functionality placeholder
document.querySelector('.secondary-btn')?.addEventListener('click', function() {
    // Export users to CSV
    console.log('Export functionality');
});

// Add User Button
document.querySelector('.primary-btn')?.addEventListener('click', function() {
    // Open add user modal
    console.log('Add user clicked');
});

// Product Card Hover Effects
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Order Card Actions
document.querySelectorAll('.order-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        console.log('Order action clicked');
    });
});

// Settings Save Buttons
document.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Show success notification
        const originalText = this.textContent;
        this.textContent = 'Saved!';
        this.style.background = '#43e97b';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 2000);
    });
});

// Message Send
const sendBtn = document.querySelector('.send-btn');
const messageInput = document.querySelector('.message-input input');

if (sendBtn && messageInput) {
    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function sendMessage() {
    const message = messageInput.value.trim();
    if (message) {
        const thread = document.querySelector('.message-thread');
        const newMessage = document.createElement('div');
        newMessage.className = 'message-sent';
        newMessage.innerHTML = `
            <div class="message-bubble">
                <p>${message}</p>
            </div>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="">
        `;
        thread.appendChild(newMessage);
        messageInput.value = '';
        
        // Scroll to bottom
        thread.scrollTop = thread.scrollHeight;
    }
}

// Toggle Switch Animation
document.querySelectorAll('.toggle-switch input').forEach(toggle => {
    toggle.addEventListener('change', function() {
        console.log('Toggle changed:', this.checked);
    });
});

// Window Resize Handler
window.addEventListener('resize', () => {
    // Reinitialize charts on resize
    initCharts();
});

// Page visibility handler - re-render charts when page becomes visible
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        initCharts();
    }
});

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-box input')?.focus();
    }
    
    // Escape to close sidebar on mobile
    if (e.key === 'Escape') {
        document.getElementById('sidebar')?.classList.add('collapsed');
    }
});

// Initialize tooltips (placeholder - can be enhanced with a library)
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            
            this._tooltip = tooltip;
        });
        
        el.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });
}

// Run tooltips init
initTooltips();

console.log('Admin Dashboard initialized successfully!');

