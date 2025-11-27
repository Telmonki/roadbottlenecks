// Riga Road Bottlenecks Application

// Initialize map centered on Riga
const map = L.map('map').setView([56.9496, 24.1052], 12);

// Add OpenStreetMap tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18
}).addTo(map);

// Store current markers
let markers = [];

// Get severity class based on severity level
function getSeverityClass(severity) {
    if (severity >= 8) return 'severe';
    if (severity >= 6) return 'high';
    if (severity >= 4) return 'moderate';
    return 'low';
}

// Get marker color based on severity
function getMarkerColor(severity) {
    if (severity >= 8) return '#ff4757';  // Severe - Red
    if (severity >= 6) return '#ffa502';  // High - Orange
    if (severity >= 4) return '#ffdd59';  // Moderate - Yellow
    return '#2ed573';                      // Low - Green
}

// Create custom marker icon
function createMarkerIcon(severity, rank) {
    const color = getMarkerColor(severity);
    return L.divIcon({
        className: 'custom-marker',
        html: `
            <div style="
                background-color: ${color};
                width: 32px;
                height: 32px;
                border-radius: 50%;
                border: 3px solid white;
                box-shadow: 0 2px 8px rgba(0,0,0,0.4);
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                font-size: 14px;
                color: ${severity >= 6 ? '#333' : 'white'};
            ">${rank}</div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
    });
}

// Create popup content
function createPopupContent(bottleneck, rank) {
    const severityClass = getSeverityClass(bottleneck.severity);
    const severityLabel = severityClass.charAt(0).toUpperCase() + severityClass.slice(1);
    const color = getMarkerColor(bottleneck.severity);

    return `
        <div class="popup-title">#${rank} - ${bottleneck.name}</div>
        <div class="popup-info">
            <p>${bottleneck.description}</p>
            <p><strong>Direction:</strong> ${bottleneck.direction}</p>
            <p><strong>Average Delay:</strong> ${bottleneck.avgDelay}</p>
        </div>
        <div class="popup-severity" style="background-color: ${color}; color: ${bottleneck.severity >= 6 ? '#333' : 'white'};">
            Severity: ${bottleneck.severity}/10 (${severityLabel})
        </div>
    `;
}

// Clear all markers from map
function clearMarkers() {
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
}

// Update bottleneck list in sidebar
function updateBottleneckList(bottlenecks) {
    const listContainer = document.getElementById('bottleneck-list');
    listContainer.innerHTML = '';

    bottlenecks.forEach((bottleneck, index) => {
        const rank = index + 1;
        const severityClass = getSeverityClass(bottleneck.severity);

        const item = document.createElement('div');
        item.className = `bottleneck-item ${severityClass}`;
        item.innerHTML = `
            <div class="rank">#${rank}</div>
            <div class="name">${bottleneck.name}</div>
            <div class="details">${bottleneck.avgDelay} delay • ${bottleneck.direction}</div>
            <span class="severity-badge">Severity: ${bottleneck.severity}/10</span>
        `;

        // Click to zoom to location
        item.addEventListener('click', () => {
            map.setView([bottleneck.lat, bottleneck.lng], 15);
            // Find and open the corresponding marker popup
            const marker = markers.find(m =>
                m.getLatLng().lat === bottleneck.lat &&
                m.getLatLng().lng === bottleneck.lng
            );
            if (marker) {
                marker.openPopup();
            }
        });

        listContainer.appendChild(item);
    });
}

// Display bottlenecks on map
function displayBottlenecks(timePeriod) {
    clearMarkers();

    const bottlenecks = bottlenecksData[timePeriod];
    if (!bottlenecks) return;

    bottlenecks.forEach((bottleneck, index) => {
        const rank = index + 1;
        const marker = L.marker([bottleneck.lat, bottleneck.lng], {
            icon: createMarkerIcon(bottleneck.severity, rank)
        }).addTo(map);

        marker.bindPopup(createPopupContent(bottleneck, rank));
        markers.push(marker);
    });

    updateBottleneckList(bottlenecks);

    // Fit map to show all markers
    if (markers.length > 0) {
        const group = L.featureGroup(markers);
        map.fitBounds(group.getBounds().pad(0.1));
    }
}

// Get current time period based on actual time
function getCurrentTimePeriod() {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 9) return 'morning-rush';
    if (hour >= 11 && hour < 13) return 'midday';
    if (hour >= 14 && hour < 16) return 'afternoon';
    if (hour >= 17 && hour < 19) return 'evening-rush';
    return 'night';
}

// Update current time display
function updateTimeDisplay() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
    const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('current-time-display').textContent =
        `Current: ${timeString} | ${dateString}`;
}

// Initialize application
function init() {
    const timePeriodSelect = document.getElementById('time-period');

    // Set initial selection based on current time
    const currentPeriod = getCurrentTimePeriod();
    timePeriodSelect.value = currentPeriod;

    // Display initial bottlenecks
    displayBottlenecks(currentPeriod);

    // Update time display
    updateTimeDisplay();
    setInterval(updateTimeDisplay, 60000); // Update every minute

    // Handle time period change
    timePeriodSelect.addEventListener('change', (e) => {
        displayBottlenecks(e.target.value);
    });
}

// Start the application when DOM is ready
document.addEventListener('DOMContentLoaded', init);
