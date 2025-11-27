// Riga Road Bottlenecks Data
// Coordinates and traffic patterns based on typical congestion in Riga, Latvia

const bottlenecksData = {
    // Morning Rush Hour (7:00 - 9:00) - Heavy inbound traffic to city center
    "morning-rush": [
        {
            id: 1,
            name: "Vanšu Bridge (Vanšu tilts)",
            description: "Major bridge crossing to Old Town, severe congestion from Pārdaugava",
            lat: 56.9503,
            lng: 24.0978,
            severity: 10,
            avgDelay: "15-25 min",
            direction: "Towards city center"
        },
        {
            id: 2,
            name: "Stone Bridge (Akmens tilts)",
            description: "Central bridge, heavy traffic from left bank",
            lat: 56.9462,
            lng: 24.1089,
            severity: 9,
            avgDelay: "12-20 min",
            direction: "Both directions"
        },
        {
            id: 3,
            name: "Brīvības - Čaka Intersection",
            description: "Major intersection near city center, peak morning congestion",
            lat: 56.9559,
            lng: 24.1233,
            severity: 9,
            avgDelay: "10-18 min",
            direction: "Towards center"
        },
        {
            id: 4,
            name: "Krasta Street - South Bridge approach",
            description: "Approach to Southern Bridge from industrial areas",
            lat: 56.9285,
            lng: 24.1312,
            severity: 8,
            avgDelay: "12-15 min",
            direction: "Northbound"
        },
        {
            id: 5,
            name: "Jugla - Brīvības Highway",
            description: "Major entry point from northeast suburbs",
            lat: 56.9789,
            lng: 24.1856,
            severity: 8,
            avgDelay: "10-15 min",
            direction: "Towards center"
        },
        {
            id: 6,
            name: "Ulmaņa gatve - Zolitūde",
            description: "Highway from airport direction, commuter traffic",
            lat: 56.9412,
            lng: 23.9856,
            severity: 7,
            avgDelay: "8-12 min",
            direction: "Eastbound"
        },
        {
            id: 7,
            name: "Mūkusalas - Daugavgrīvas",
            description: "Pārdaugava intersection, congestion from residential areas",
            lat: 56.9356,
            lng: 24.0678,
            severity: 7,
            avgDelay: "8-12 min",
            direction: "Towards bridges"
        },
        {
            id: 8,
            name: "Deglava Bridge",
            description: "Eastern bridge over Daugava branch, commuter traffic",
            lat: 56.9234,
            lng: 24.1789,
            severity: 6,
            avgDelay: "6-10 min",
            direction: "Westbound"
        },
        {
            id: 9,
            name: "Tallinas - Duntes Intersection",
            description: "Northern approach to city, moderate congestion",
            lat: 56.9823,
            lng: 24.1156,
            severity: 6,
            avgDelay: "5-10 min",
            direction: "Southbound"
        },
        {
            id: 10,
            name: "Salu Bridge",
            description: "Island bridge near Central Market",
            lat: 56.9425,
            lng: 24.1145,
            severity: 5,
            avgDelay: "5-8 min",
            direction: "Both directions"
        }
    ],

    // Midday (11:00 - 13:00) - Lower congestion, shopping/business traffic
    "midday": [
        {
            id: 1,
            name: "Brīvības - Elizabetes Intersection",
            description: "Central business district, shopping traffic",
            lat: 56.9545,
            lng: 24.1178,
            severity: 5,
            avgDelay: "5-8 min",
            direction: "Both directions"
        },
        {
            id: 2,
            name: "Stone Bridge (Akmens tilts)",
            description: "Moderate midday traffic",
            lat: 56.9462,
            lng: 24.1089,
            severity: 5,
            avgDelay: "4-7 min",
            direction: "Both directions"
        },
        {
            id: 3,
            name: "Alfa Shopping Center Area",
            description: "Shopping traffic near major mall",
            lat: 56.9678,
            lng: 24.1678,
            severity: 5,
            avgDelay: "5-8 min",
            direction: "All directions"
        },
        {
            id: 4,
            name: "Central Station (Stacijas laukums)",
            description: "Train station area, taxi and bus traffic",
            lat: 56.9498,
            lng: 24.1134,
            severity: 4,
            avgDelay: "3-6 min",
            direction: "Circulating"
        },
        {
            id: 5,
            name: "Vanšu Bridge",
            description: "Light midday traffic",
            lat: 56.9503,
            lng: 24.0978,
            severity: 4,
            avgDelay: "3-5 min",
            direction: "Both directions"
        },
        {
            id: 6,
            name: "Spice Shopping Area - Lielirbes",
            description: "Shopping center traffic",
            lat: 56.9234,
            lng: 24.0345,
            severity: 4,
            avgDelay: "4-6 min",
            direction: "Both directions"
        },
        {
            id: 7,
            name: "Old Town - Audēju Street",
            description: "Narrow streets, tourist traffic",
            lat: 56.9478,
            lng: 24.1067,
            severity: 3,
            avgDelay: "3-5 min",
            direction: "One-way"
        },
        {
            id: 8,
            name: "Barona - Gertrūdes Intersection",
            description: "Central residential area",
            lat: 56.9534,
            lng: 24.1289,
            severity: 3,
            avgDelay: "2-4 min",
            direction: "Both directions"
        },
        {
            id: 9,
            name: "Dzirnavu - Čaka",
            description: "Light lunchtime traffic",
            lat: 56.9512,
            lng: 24.1256,
            severity: 3,
            avgDelay: "2-4 min",
            direction: "Both directions"
        },
        {
            id: 10,
            name: "Maskavas Street - Latgales",
            description: "Eastern district, moderate flow",
            lat: 56.9412,
            lng: 24.1456,
            severity: 2,
            avgDelay: "2-3 min",
            direction: "Both directions"
        }
    ],

    // Afternoon (14:00 - 16:00) - Moderate traffic, school pickup
    "afternoon": [
        {
            id: 1,
            name: "Brīvības Street - Schools Zone",
            description: "School traffic, parent pickups",
            lat: 56.9612,
            lng: 24.1289,
            severity: 6,
            avgDelay: "6-10 min",
            direction: "Both directions"
        },
        {
            id: 2,
            name: "Vanšu Bridge",
            description: "Increasing afternoon traffic",
            lat: 56.9503,
            lng: 24.0978,
            severity: 6,
            avgDelay: "5-9 min",
            direction: "Both directions"
        },
        {
            id: 3,
            name: "Stone Bridge (Akmens tilts)",
            description: "Building afternoon congestion",
            lat: 56.9462,
            lng: 24.1089,
            severity: 6,
            avgDelay: "5-8 min",
            direction: "Both directions"
        },
        {
            id: 4,
            name: "Imanta - Kurzemes prospekts",
            description: "Residential area, school traffic",
            lat: 56.9378,
            lng: 23.9945,
            severity: 5,
            avgDelay: "5-8 min",
            direction: "Both directions"
        },
        {
            id: 5,
            name: "Purvciems - Dzelzavas",
            description: "Eastern suburb school zone",
            lat: 56.9567,
            lng: 24.1789,
            severity: 5,
            avgDelay: "4-7 min",
            direction: "Both directions"
        },
        {
            id: 6,
            name: "Āgenskalns Market Area",
            description: "Afternoon shopping traffic",
            lat: 56.9389,
            lng: 24.0734,
            severity: 4,
            avgDelay: "4-6 min",
            direction: "Both directions"
        },
        {
            id: 7,
            name: "Teika - Brīvības gatve",
            description: "Residential area approaching rush",
            lat: 56.9689,
            lng: 24.1534,
            severity: 4,
            avgDelay: "3-6 min",
            direction: "Both directions"
        },
        {
            id: 8,
            name: "Krasta - Prūšu Intersection",
            description: "Industrial area, shift change traffic",
            lat: 56.9198,
            lng: 24.1345,
            severity: 4,
            avgDelay: "4-6 min",
            direction: "Northbound"
        },
        {
            id: 9,
            name: "Mežciems - Jugla Highway",
            description: "Suburban traffic buildup",
            lat: 56.9712,
            lng: 24.1945,
            severity: 3,
            avgDelay: "3-5 min",
            direction: "Towards center"
        },
        {
            id: 10,
            name: "Ziepniekkalns Area",
            description: "Southern residential, light traffic",
            lat: 56.9134,
            lng: 24.0567,
            severity: 3,
            avgDelay: "2-4 min",
            direction: "Both directions"
        }
    ],

    // Evening Rush (17:00 - 19:00) - Heavy outbound traffic from city center
    "evening-rush": [
        {
            id: 1,
            name: "Stone Bridge (Akmens tilts)",
            description: "Massive outbound congestion to Pārdaugava",
            lat: 56.9462,
            lng: 24.1089,
            severity: 10,
            avgDelay: "18-30 min",
            direction: "Westbound to Pārdaugava"
        },
        {
            id: 2,
            name: "Vanšu Bridge",
            description: "Severe evening congestion, outbound traffic",
            lat: 56.9503,
            lng: 24.0978,
            severity: 10,
            avgDelay: "15-25 min",
            direction: "Westbound"
        },
        {
            id: 3,
            name: "Brīvības - Čaka Intersection",
            description: "Major intersection gridlock during rush",
            lat: 56.9559,
            lng: 24.1233,
            severity: 9,
            avgDelay: "12-20 min",
            direction: "All directions"
        },
        {
            id: 4,
            name: "Krasta Street - Industrial Zone",
            description: "Factory workers leaving, heavy truck traffic",
            lat: 56.9285,
            lng: 24.1312,
            severity: 9,
            avgDelay: "12-18 min",
            direction: "Southbound"
        },
        {
            id: 5,
            name: "Ulmaņa gatve - Towards Airport",
            description: "Major outbound route to western suburbs",
            lat: 56.9412,
            lng: 23.9856,
            severity: 8,
            avgDelay: "10-15 min",
            direction: "Westbound"
        },
        {
            id: 6,
            name: "Jugla Highway Exit",
            description: "Northeast suburban exodus",
            lat: 56.9789,
            lng: 24.1856,
            severity: 8,
            avgDelay: "10-15 min",
            direction: "Outbound"
        },
        {
            id: 7,
            name: "South Bridge (Dienvidu tilts)",
            description: "Southern route congestion",
            lat: 56.9178,
            lng: 24.1189,
            severity: 7,
            avgDelay: "8-12 min",
            direction: "Southbound"
        },
        {
            id: 8,
            name: "Mūkusalas Street",
            description: "Post-bridge congestion in Pārdaugava",
            lat: 56.9356,
            lng: 24.0678,
            severity: 7,
            avgDelay: "8-12 min",
            direction: "Westbound"
        },
        {
            id: 9,
            name: "Tallinas - Northern Exit",
            description: "Traffic to northern suburbs",
            lat: 56.9823,
            lng: 24.1156,
            severity: 6,
            avgDelay: "6-10 min",
            direction: "Northbound"
        },
        {
            id: 10,
            name: "Maskavas - Lubānas",
            description: "Eastern suburb traffic",
            lat: 56.9356,
            lng: 24.1623,
            severity: 6,
            avgDelay: "5-10 min",
            direction: "Eastbound"
        }
    ],

    // Night (21:00 - 6:00) - Light traffic, construction/maintenance zones
    "night": [
        {
            id: 1,
            name: "Old Town - Kaļķu Street",
            description: "Nightlife area, pedestrian conflicts",
            lat: 56.9489,
            lng: 24.1078,
            severity: 3,
            avgDelay: "2-5 min",
            direction: "One-way"
        },
        {
            id: 2,
            name: "Vanšu Bridge",
            description: "Light night traffic, occasional maintenance",
            lat: 56.9503,
            lng: 24.0978,
            severity: 2,
            avgDelay: "1-3 min",
            direction: "Both directions"
        },
        {
            id: 3,
            name: "Central Station Area",
            description: "Taxi queues, late train arrivals",
            lat: 56.9498,
            lng: 24.1134,
            severity: 2,
            avgDelay: "2-4 min",
            direction: "Circulating"
        },
        {
            id: 4,
            name: "Airport Road - Construction Zone",
            description: "Night road works",
            lat: 56.9267,
            lng: 23.9534,
            severity: 2,
            avgDelay: "3-5 min",
            direction: "Both directions"
        },
        {
            id: 5,
            name: "Brīvības Street - Night Works",
            description: "Occasional road maintenance",
            lat: 56.9612,
            lng: 24.1289,
            severity: 2,
            avgDelay: "2-4 min",
            direction: "Varies"
        },
        {
            id: 6,
            name: "Stone Bridge",
            description: "Minimal night traffic",
            lat: 56.9462,
            lng: 24.1089,
            severity: 1,
            avgDelay: "0-2 min",
            direction: "Both directions"
        },
        {
            id: 7,
            name: "Krasta Street",
            description: "Early morning freight traffic",
            lat: 56.9285,
            lng: 24.1312,
            severity: 1,
            avgDelay: "1-2 min",
            direction: "Both directions"
        },
        {
            id: 8,
            name: "South Bridge",
            description: "Light traffic, smooth flow",
            lat: 56.9178,
            lng: 24.1189,
            severity: 1,
            avgDelay: "0-1 min",
            direction: "Both directions"
        },
        {
            id: 9,
            name: "Deglava Bridge",
            description: "Minimal night congestion",
            lat: 56.9234,
            lng: 24.1789,
            severity: 1,
            avgDelay: "0-1 min",
            direction: "Both directions"
        },
        {
            id: 10,
            name: "Jugla Highway",
            description: "Free-flowing night traffic",
            lat: 56.9789,
            lng: 24.1856,
            severity: 1,
            avgDelay: "0-1 min",
            direction: "Both directions"
        }
    ]
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = bottlenecksData;
}
