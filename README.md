# Riga Road Bottlenecks

A web application that displays the top 10 traffic bottlenecks in Riga, Latvia based on the time of day.

## Features

- **Interactive Map**: View bottleneck locations on an OpenStreetMap-based map
- **Time-Based Filtering**: Switch between different time periods:
  - Morning Rush (7:00 - 9:00)
  - Midday (11:00 - 13:00)
  - Afternoon (14:00 - 16:00)
  - Evening Rush (17:00 - 19:00)
  - Night (21:00 - 6:00)
- **Severity Indicators**: Color-coded markers showing congestion severity (1-10 scale)
- **Detailed Information**: Click on markers or list items to see delay times and directions
- **Auto-Detection**: Automatically selects the current time period on load

## How to Run

### Option 1: Using Python (Recommended)

```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

### Option 2: Using Node.js

```bash
npx serve
```

### Option 3: Open Directly

Simply open `index.html` in a modern web browser. Note: Some browsers may have CORS restrictions when opening files directly.

## File Structure

```
├── index.html      # Main HTML page
├── styles.css      # Styling
├── app.js          # Application logic
├── bottlenecks.js  # Traffic bottleneck data
└── README.md       # This file
```

## Data

The bottleneck data is based on typical traffic patterns observed in Riga, including:

- Major bridge crossings (Vanšu tilts, Akmens tilts, Salu tilts)
- Key intersections (Brīvības-Čaka, Brīvības-Elizabetes)
- Highway entry/exit points (Jugla, Ulmaņa gatve)
- Industrial and residential areas

## Technologies Used

- Leaflet.js for interactive mapping
- OpenStreetMap for map tiles
- Vanilla JavaScript (no frameworks)
- CSS Grid and Flexbox for layout
