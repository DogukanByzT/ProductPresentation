// Police MDT JavaScript - Interactive Functions

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeMDT();
});

// Main initialization function
function initializeMDT() {
    setupNavigation();
    setupClock();
    setupDutyToggle();
    setupSearchFunctions();
    setupDispatchChat();
    setupKeyboardShortcuts();
    
    // Show initial tab
    showTab('dashboard');
}

// Navigation System
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Show corresponding tab
            showTab(tabId);
        });
    });
}

// Tab switching function
function showTab(tabId) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.classList.add('active');
        
        // Trigger any tab-specific initialization
        initializeTabContent(tabId);
    }
}

// Tab-specific initialization
function initializeTabContent(tabId) {
    switch(tabId) {
        case 'dashboard':
            updateDashboardStats();
            break;
        case 'dispatch':
            scrollChatToBottom();
            break;
        default:
            break;
    }
}

// Live Clock System
function setupClock() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    };
    
    const dateTimeString = now.toLocaleDateString('en-US', options);
    const dateTimeElement = document.getElementById('datetime');
    
    if (dateTimeElement) {
        dateTimeElement.textContent = dateTimeString;
    }
}

// Duty Status Toggle
function setupDutyToggle() {
    const dutyToggle = document.getElementById('dutyToggle');
    
    if (dutyToggle) {
        dutyToggle.addEventListener('click', function() {
            toggleDutyStatus();
        });
    }
}

function toggleDutyStatus() {
    const dutyToggle = document.getElementById('dutyToggle');
    const statusText = dutyToggle.querySelector('.status-text');
    
    if (dutyToggle.classList.contains('on-duty')) {
        // Switch to off duty
        dutyToggle.classList.remove('on-duty');
        dutyToggle.classList.add('off-duty');
        statusText.textContent = 'Off Duty';
        
        // Add notification
        addActivityFeedItem('System', 'Officer went off duty', 'info');
    } else {
        // Switch to on duty
        dutyToggle.classList.remove('off-duty');
        dutyToggle.classList.add('on-duty');
        statusText.textContent = 'On Duty';
        
        // Add notification
        addActivityFeedItem('System', 'Officer is now on duty', 'info');
    }
}

// Dashboard Statistics Update
function updateDashboardStats() {
    // Simulate real-time stat updates
    const stats = [
        { selector: '.stat-item:nth-child(1) .stat-number', value: Math.floor(Math.random() * 15) + 5 },
        { selector: '.stat-item:nth-child(2) .stat-number', value: Math.floor(Math.random() * 8) + 2 },
        { selector: '.stat-item:nth-child(3) .stat-number', value: Math.floor(Math.random() * 5) + 1 },
        { selector: '.stat-item:nth-child(4) .stat-number', value: Math.floor(Math.random() * 20) + 10 }
    ];
    
    stats.forEach(stat => {
        const element = document.querySelector(stat.selector);
        if (element) {
            animateNumberChange(element, stat.value);
        }
    });
}

function animateNumberChange(element, newValue) {
    const currentValue = parseInt(element.textContent) || 0;
    const difference = newValue - currentValue;
    const steps = 20;
    const stepValue = difference / steps;
    let current = currentValue;
    
    const animation = setInterval(() => {
        current += stepValue;
        element.textContent = Math.round(current);
        
        if (Math.abs(current - newValue) < Math.abs(stepValue)) {
            element.textContent = newValue;
            clearInterval(animation);
        }
    }, 50);
}

// Activity Feed Management
function addActivityFeedItem(sender, message, priority = 'normal') {
    const feedItems = document.querySelector('.feed-items');
    if (!feedItems) return;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
    
    const feedItem = document.createElement('div');
    feedItem.className = `feed-item priority-${priority}`;
    feedItem.innerHTML = `
        <span class="time">${timeString}</span>
        <span class="message">${message}</span>
    `;
    
    // Add to top of feed
    feedItems.insertBefore(feedItem, feedItems.firstChild);
    
    // Remove old items if too many
    const maxItems = 10;
    while (feedItems.children.length > maxItems) {
        feedItems.removeChild(feedItems.lastChild);
    }
    
    // Animate new item
    feedItem.style.opacity = '0';
    feedItem.style.transform = 'translateX(-20px)';
    
    requestAnimationFrame(() => {
        feedItem.style.transition = 'all 0.3s ease';
        feedItem.style.opacity = '1';
        feedItem.style.transform = 'translateX(0)';
    });
}

// Search Functions
function setupSearchFunctions() {
    // Citizen search
    const citizenSearchInput = document.getElementById('citizenSearch');
    if (citizenSearchInput) {
        citizenSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchCitizen();
            }
        });
    }
    
    // Vehicle search
    const vehicleSearchInput = document.getElementById('vehicleSearch');
    if (vehicleSearchInput) {
        vehicleSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchVehicle();
            }
        });
    }
}

// Citizen Search Function
function searchCitizen() {
    const searchInput = document.getElementById('citizenSearch');
    const searchQuery = searchInput.value.trim();
    
    if (searchQuery === '') {
        alert('Please enter a citizen name or ID number');
        return;
    }
    
    // Show loading state
    showSearchLoading('citizen');
    
    // Simulate search delay
    setTimeout(() => {
        displayCitizenResults(searchQuery);
    }, 1500);
}

function showSearchLoading(type) {
    const resultsContainer = document.getElementById(`${type}Results`);
    if (resultsContainer) {
        resultsContainer.style.display = 'block';
        resultsContainer.innerHTML = `
            <div class="card">
                <div style="text-align: center; padding: 40px;">
                    <div class="loading"></div>
                    <p style="margin-top: 15px; color: #93c5fd;">Searching database...</p>
                </div>
            </div>
        `;
    }
}

function displayCitizenResults(searchQuery) {
    const resultsContainer = document.getElementById('citizenResults');
    if (!resultsContainer) return;
    
    // Simulate different search results based on query
    const mockData = getCitizenMockData(searchQuery);
    
    // Update the existing HTML with new data
    updateCitizenProfile(mockData);
    
    // Add search to activity feed
    addActivityFeedItem('System', `Citizen search: ${searchQuery}`, 'normal');
}

function getCitizenMockData(query) {
    // Different mock data based on search query
    const mockProfiles = {
        'john': {
            name: 'John Martinez',
            id: '#945821',
            dob: '11/22/1990',
            address: '1832 Vinewood Blvd, Vinewood',
            phone: '(555) 987-6543',
            gang: 'None',
            gangClass: 'gang-none',
            licenses: [
                { type: 'driver', icon: '🚗', name: 'Driver\'s License', status: 'Valid', class: 'valid' },
                { type: 'firearm', icon: '🔫', name: 'Firearms Permit', status: 'Valid', class: 'valid' },
                { type: 'pilot', icon: '🛩️', name: 'Pilot License', status: 'None', class: 'none' }
            ],
            records: [
                { date: '2023-09-20', charge: 'Parking Violation - $75 Fine' },
                { date: '2023-03-15', charge: 'Vehicle Registration Expired - Warning' }
            ]
        },
        'default': {
            name: 'Michael Rodriguez',
            id: '#847291',
            dob: '03/15/1985',
            address: '1247 Grove Street, Los Santos',
            phone: '(555) 123-4567',
            gang: 'None',
            gangClass: 'gang-none',
            licenses: [
                { type: 'driver', icon: '🚗', name: 'Driver\'s License', status: 'Valid', class: 'valid' },
                { type: 'firearm', icon: '🔫', name: 'Firearms Permit', status: 'Expired', class: 'expired' },
                { type: 'pilot', icon: '🛩️', name: 'Pilot License', status: 'None', class: 'none' }
            ],
            records: [
                { date: '2023-08-15', charge: 'Speeding - $150 Fine' },
                { date: '2022-12-03', charge: 'Disorderly Conduct - Warning' }
            ]
        }
    };
    
    const key = query.toLowerCase().includes('john') ? 'john' : 'default';
    return mockProfiles[key];
}

function updateCitizenProfile(data) {
    // Update basic info
    document.getElementById('citizenName').textContent = data.name;
    document.getElementById('citizenId').textContent = `ID: ${data.id}`;
    document.getElementById('citizenDob').textContent = data.dob;
    document.getElementById('citizenAddress').textContent = data.address;
    document.getElementById('citizenPhone').textContent = data.phone;
    
    // Update gang affiliation
    const gangElement = document.getElementById('citizenGang');
    gangElement.textContent = data.gang;
    gangElement.className = data.gangClass;
    
    // Update licenses
    const licensesGrid = document.querySelector('.licenses-grid');
    licensesGrid.innerHTML = '';
    
    data.licenses.forEach(license => {
        const licenseElement = document.createElement('div');
        licenseElement.className = `license-item ${license.class}`;
        licenseElement.innerHTML = `
            <span class="license-icon">${license.icon}</span>
            <span class="license-name">${license.name}</span>
            <span class="license-status">${license.status}</span>
        `;
        licensesGrid.appendChild(licenseElement);
    });
    
    // Update criminal record
    const criminalRecord = document.querySelector('.criminal-record');
    criminalRecord.innerHTML = '';
    
    data.records.forEach(record => {
        const recordElement = document.createElement('div');
        recordElement.className = 'record-item';
        recordElement.innerHTML = `
            <span class="record-date">${record.date}</span>
            <span class="record-charge">${record.charge}</span>
        `;
        criminalRecord.appendChild(recordElement);
    });
}

// Vehicle Search Function
function searchVehicle() {
    const searchInput = document.getElementById('vehicleSearch');
    const searchQuery = searchInput.value.trim().toUpperCase();
    
    if (searchQuery === '') {
        alert('Please enter a license plate number');
        return;
    }
    
    // Show loading state
    showSearchLoading('vehicle');
    
    // Simulate search delay
    setTimeout(() => {
        displayVehicleResults(searchQuery);
    }, 1500);
}

function displayVehicleResults(searchQuery) {
    const resultsContainer = document.getElementById('vehicleResults');
    if (!resultsContainer) return;
    
    // Simulate different vehicle results
    const mockData = getVehicleMockData(searchQuery);
    
    // Update the existing HTML with new data
    updateVehicleProfile(mockData);
    
    // Add search to activity feed
    addActivityFeedItem('System', `Vehicle search: ${searchQuery}`, 'normal');
}

function getVehicleMockData(plate) {
    const mockVehicles = {
        'STOLEN123': {
            plate: plate,
            make: 'Übermacht',
            model: 'Oracle',
            color: 'Dark Red',
            year: '2022',
            owner: 'UNKNOWN - STOLEN VEHICLE',
            registration: 'Expired',
            insurance: 'Unknown',
            stolen: true,
            stops: [
                { date: '2023-11-30 18:45', reason: 'Vehicle reported stolen', officer: 'Officer A. Davis #4829' },
                { date: '2023-11-25 12:30', reason: 'Last known location - Downtown', officer: 'System Alert' }
            ]
        },
        'default': {
            plate: plate,
            make: 'Vapid',
            model: 'Dominator',
            color: 'Metallic Black',
            year: '2023',
            owner: 'Michael Rodriguez',
            registration: 'Valid',
            insurance: 'Valid',
            stolen: false,
            stops: [
                { date: '2023-11-28 14:30', reason: 'Speeding - Citation Issued', officer: 'Officer J. Smith #2847' },
                { date: '2023-09-15 09:45', reason: 'Routine Traffic Stop - Warning', officer: 'Officer K. Johnson #1923' }
            ]
        }
    };
    
    const key = plate.includes('STOLEN') ? 'STOLEN123' : 'default';
    return mockVehicles[key];
}

function updateVehicleProfile(data) {
    // Update basic info
    document.getElementById('vehiclePlate').textContent = data.plate;
    document.getElementById('vehicleMake').textContent = data.make;
    document.getElementById('vehicleModel').textContent = data.model;
    document.getElementById('vehicleColor').textContent = data.color;
    document.getElementById('vehicleYear').textContent = data.year;
    document.getElementById('vehicleOwner').textContent = data.owner;
    
    // Update status indicators
    const registrationElement = document.getElementById('vehicleRegistration');
    registrationElement.textContent = data.registration;
    registrationElement.className = data.registration === 'Valid' ? 'status-valid' : 'status-invalid';
    
    const insuranceElement = document.getElementById('vehicleInsurance');
    insuranceElement.textContent = data.insurance;
    insuranceElement.className = data.insurance === 'Valid' ? 'status-valid' : 'status-invalid';
    
    // Update stolen indicator
    const stolenIndicator = document.getElementById('stolenIndicator');
    if (data.stolen) {
        stolenIndicator.style.display = 'block';
        // Add alert to activity feed
        addActivityFeedItem('ALERT', `STOLEN VEHICLE SEARCHED: ${data.plate}`, 'high');
    } else {
        stolenIndicator.style.display = 'none';
    }
    
    // Update stops history
    const stopsHistory = document.querySelector('.stops-history');
    stopsHistory.innerHTML = '';
    
    data.stops.forEach(stop => {
        const stopElement = document.createElement('div');
        stopElement.className = 'stop-item';
        stopElement.innerHTML = `
            <span class="stop-date">${stop.date}</span>
            <span class="stop-reason">${stop.reason}</span>
            <span class="stop-officer">${stop.officer}</span>
        `;
        stopsHistory.appendChild(stopElement);
    });
}

// Dispatch Chat System
function setupDispatchChat() {
    const chatInput = document.getElementById('chatInput');
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Simulate incoming messages
    simulateIncomingMessages();
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const messagePriority = document.getElementById('messagePriority');
    const message = chatInput.value.trim();
    
    if (message === '') return;
    
    const priority = messagePriority.value;
    const unitId = 'ADAM-12'; // Could be dynamic
    
    addChatMessage(unitId, message, priority);
    
    // Clear input
    chatInput.value = '';
    
    // Add to activity feed
    addActivityFeedItem('Dispatch', `Message sent: ${message}`, priority);
}

function addChatMessage(sender, content, priority = 'normal') {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: false 
    });
    
    const messageElement = document.createElement('div');
    messageElement.className = `message priority-${priority}`;
    messageElement.innerHTML = `
        <span class="message-time">${timeString}</span>
        <span class="message-sender">${sender}</span>
        <span class="message-content">${content}</span>
    `;
    
    chatMessages.appendChild(messageElement);
    scrollChatToBottom();
    
    // Animate new message
    messageElement.style.opacity = '0';
    messageElement.style.transform = 'translateY(20px)';
    
    requestAnimationFrame(() => {
        messageElement.style.transition = 'all 0.3s ease';
        messageElement.style.opacity = '1';
        messageElement.style.transform = 'translateY(0)';
    });
}

function scrollChatToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function simulateIncomingMessages() {
    const messages = [
        { sender: 'DISPATCH', content: 'All units, be advised - vehicle pursuit in progress on the interstate', priority: 'high', delay: 30000 },
        { sender: 'UNIT-7', content: 'Unit 7 responding to domestic disturbance call on Strawberry Ave', priority: 'normal', delay: 45000 },
        { sender: 'DISPATCH', content: 'Weather alert: Heavy rain expected in downtown area, exercise caution', priority: 'info', delay: 60000 },
        { sender: 'UNIT-3', content: 'Traffic stop complete, no violations found', priority: 'normal', delay: 90000 }
    ];
    
    messages.forEach((msg, index) => {
        setTimeout(() => {
            addChatMessage(msg.sender, msg.content, msg.priority);
        }, msg.delay);
    });
}

// Keyboard Shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Alt + number keys for quick tab switching
        if (e.altKey && e.key >= '1' && e.key <= '9') {
            e.preventDefault();
            const tabIndex = parseInt(e.key) - 1;
            const navItems = document.querySelectorAll('.nav-item');
            
            if (navItems[tabIndex]) {
                navItems[tabIndex].click();
            }
        }
        
        // Ctrl + D for duty toggle
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            toggleDutyStatus();
        }
        
        // F5 to refresh stats
        if (e.key === 'F5') {
            e.preventDefault();
            updateDashboardStats();
            addActivityFeedItem('System', 'Dashboard statistics refreshed', 'info');
        }
    });
}

// Notes saving functionality
function setupNotesSaving() {
    const saveNotesBtn = document.querySelector('.save-notes-btn');
    if (saveNotesBtn) {
        saveNotesBtn.addEventListener('click', function() {
            const notesArea = document.querySelector('.notes-area');
            const notes = notesArea.value.trim();
            
            if (notes) {
                // Simulate saving
                this.textContent = 'Saving...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.textContent = 'Saved!';
                    setTimeout(() => {
                        this.textContent = 'Save Notes';
                        this.disabled = false;
                    }, 1000);
                }, 500);
                
                addActivityFeedItem('System', 'Officer notes saved', 'info');
            }
        });
    }
}

// Utility function to format time
function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
    });
}

// Utility function to format date
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

// Emergency alert system
function triggerEmergencyAlert(message, location = '') {
    const alertMessage = location ? `${message} at ${location}` : message;
    
    // Add high priority message to chat
    addChatMessage('EMERGENCY', alertMessage, 'high');
    
    // Add to activity feed
    addActivityFeedItem('EMERGENCY', alertMessage, 'high');
    
    // Flash the screen (optional visual indicator)
    flashScreen();
}

function flashScreen() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(239, 68, 68, 0.3);
        z-index: 9999;
        pointer-events: none;
        animation: flashAnimation 0.5s ease-in-out;
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        document.body.removeChild(overlay);
    }, 500);
}

// Add CSS for flash animation
const style = document.createElement('style');
style.textContent = `
    @keyframes flashAnimation {
        0% { opacity: 0; }
        50% { opacity: 1; }
        100% { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Auto-refresh functionality for live data
function startAutoRefresh() {
    // Refresh dashboard stats every 30 seconds
    setInterval(() => {
        if (document.querySelector('.tab-content.active')?.id === 'dashboard') {
            updateDashboardStats();
        }
    }, 30000);
    
    // Add random activity feed items every 2-3 minutes
    const randomFeedInterval = setInterval(() => {
        const randomMessages = [
            { message: 'Routine patrol completed in Sector 7', priority: 'normal' },
            { message: 'Traffic advisory: Construction on Main Street', priority: 'info' },
            { message: 'Unit requested backup for suspicious activity', priority: 'high' },
            { message: 'Citizen assistance completed - lost tourist', priority: 'normal' },
            { message: 'Vehicle registration check completed', priority: 'normal' }
        ];
        
        const randomMsg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
        addActivityFeedItem('System', randomMsg.message, randomMsg.priority);
    }, Math.random() * 60000 + 120000); // 2-3 minutes
}

// Initialize auto-refresh when page loads
setTimeout(startAutoRefresh, 5000);

// Export functions for external use (if needed for FiveM integration)
if (typeof window !== 'undefined') {
    window.MDT = {
        addActivityFeedItem,
        addChatMessage,
        triggerEmergencyAlert,
        showTab,
        updateDashboardStats
    };
}