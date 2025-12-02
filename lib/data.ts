export interface Room {
  id: string;
  name: string;
  capacity: number;
  available: boolean;
  features: string[];
  image: string;
}

export interface Building {
  id: string;
  name: string;
  rooms: Room[];
  image: string;
  location: {
    lat: number;
    lng: number;
  };
}

export interface Campus {
  id: string;
  name: string;
  buildings: Building[];
  image: string;
  description: string;
}

export const campuses: Campus[] = [
  {
    id: "north",
    name: "North Campus",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&h=600&fit=crop",
    description: "Historic campus with modern study facilities and collaborative spaces",
    buildings: [
      {
        id: "olney",
        name: "Olney Hall",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
        location: { lat: 42.6526, lng: -71.3265 },
        rooms: [
          {
            id: "olney-301",
            name: "Room 301",
            capacity: 4,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
          },
          {
            id: "olney-302",
            name: "Room 302",
            capacity: 6,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector"],
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
          },
          {
            id: "olney-303",
            name: "Room 303",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          },
          {
            id: "olney-401",
            name: "Room 401",
            capacity: 4,
            available: false,
            features: ["Whiteboard", "WiFi"],
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop"
          },
          {
            id: "olney-402",
            name: "Room 402",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Large Table"],
            image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop"
          },
          {
            id: "olney-403",
            name: "Room 403",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          },
          {
            id: "olney-501",
            name: "Room 501",
            capacity: 12,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector", "Large Table"],
            image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=800&h=600&fit=crop"
          },
          {
            id: "olney-502",
            name: "Room 502",
            capacity: 4,
            available: false,
            features: ["Whiteboard", "WiFi", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&h=600&fit=crop"
          }
        ]
      },
      {
        id: "southwick",
        name: "Southwick Hall",
        image: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=800&h=600&fit=crop",
        location: { lat: 42.6532, lng: -71.3271 },
        rooms: [
          {
            id: "southwick-201",
            name: "Room 201",
            capacity: 10,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "TV Display"],
            image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=800&h=600&fit=crop"
          },
          {
            id: "southwick-202",
            name: "Room 202",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop"
          },
          {
            id: "southwick-203",
            name: "Room 203",
            capacity: 4,
            available: false,
            features: ["Whiteboard", "WiFi"],
            image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&h=600&fit=crop"
          },
          {
            id: "southwick-204",
            name: "Room 204",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector"],
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
          },
          {
            id: "southwick-301",
            name: "Room 301",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
          },
          {
            id: "southwick-302",
            name: "Room 302",
            capacity: 10,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets", "TV Display", "Large Table"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          }
        ]
      },
      {
        id: "dugan",
        name: "Dugan Hall",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
        location: { lat: 42.6519, lng: -71.3258 },
        rooms: [
          {
            id: "dugan-101",
            name: "Room 101",
            capacity: 12,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector", "Large Table"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          },
          {
            id: "dugan-102",
            name: "Room 102",
            capacity: 8,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1497366858526-0766cadbe8fa?w=800&h=600&fit=crop"
          },
          {
            id: "dugan-103",
            name: "Room 103",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&h=600&fit=crop"
          },
          {
            id: "dugan-104",
            name: "Room 104",
            capacity: 4,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop"
          },
          {
            id: "dugan-201",
            name: "Room 201",
            capacity: 10,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "TV Display"],
            image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop"
          },
          {
            id: "dugan-202",
            name: "Room 202",
            capacity: 6,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop"
          }
        ]
      }
    ]
  },
  {
    id: "south",
    name: "South Campus",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "Library and quiet study areas perfect for focused learning",
    buildings: [
      {
        id: "ball",
        name: "Ball Hall",
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=600&fit=crop",
        location: { lat: 42.6540, lng: -71.3280 },
        rooms: [
          {
            id: "ball-201",
            name: "Room 201",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector"],
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
          },
          {
            id: "ball-202",
            name: "Room 202",
            capacity: 4,
            available: false,
            features: ["Whiteboard", "WiFi"],
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
          },
          {
            id: "ball-301",
            name: "Room 301",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop"
          },
          {
            id: "ball-302",
            name: "Room 302",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Large Table"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          },
          {
            id: "ball-303",
            name: "Room 303",
            capacity: 4,
            available: false,
            features: ["Whiteboard", "WiFi", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&h=600&fit=crop"
          }
        ]
      },
      {
        id: "o-leary",
        name: "O'Leary Library",
        image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=600&fit=crop",
        location: { lat: 42.6545, lng: -71.3275 },
        rooms: [
          {
            id: "oleary-study1",
            name: "Study Room 1",
            capacity: 4,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop"
          },
          {
            id: "oleary-study2",
            name: "Study Room 2",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=800&h=600&fit=crop"
          },
          {
            id: "oleary-study3",
            name: "Study Room 3",
            capacity: 8,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets", "TV Display"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          },
          {
            id: "oleary-study4",
            name: "Study Room 4",
            capacity: 4,
            available: true,
            features: ["Whiteboard", "WiFi", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&h=600&fit=crop"
          },
          {
            id: "oleary-study5",
            name: "Study Room 5",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
          },
          {
            id: "oleary-study6",
            name: "Study Room 6",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "TV Display"],
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
          }
        ]
      }
    ]
  },
  {
    id: "east",
    name: "East Campus",
    image: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=800&h=600&fit=crop",
    description: "Modern technology-equipped rooms with cutting-edge amenities",
    buildings: [
      {
        id: "perry",
        name: "Perry Hall",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
        location: { lat: 42.6555, lng: -71.3290 },
        rooms: [
          {
            id: "perry-101",
            name: "Room 101",
            capacity: 10,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector"],
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
          },
          {
            id: "perry-102",
            name: "Room 102",
            capacity: 6,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
          },
          {
            id: "perry-201",
            name: "Room 201",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "TV Display"],
            image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop"
          },
          {
            id: "perry-202",
            name: "Room 202",
            capacity: 4,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          },
          {
            id: "perry-301",
            name: "Room 301",
            capacity: 10,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector", "Large Table"],
            image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=800&h=600&fit=crop"
          }
        ]
      },
      {
        id: "kitson",
        name: "Kitson Hall",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
        location: { lat: 42.6548, lng: -71.3285 },
        rooms: [
          {
            id: "kitson-301",
            name: "Room 301",
            capacity: 4,
            available: true,
            features: ["Whiteboard", "WiFi"],
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop"
          },
          {
            id: "kitson-302",
            name: "Room 302",
            capacity: 6,
            available: false,
            features: ["Whiteboard", "WiFi", "Power Outlets"],
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop"
          },
          {
            id: "kitson-303",
            name: "Room 303",
            capacity: 8,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Large Table"],
            image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&h=600&fit=crop"
          },
          {
            id: "kitson-304",
            name: "Room 304",
            capacity: 6,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Quiet Zone"],
            image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&h=600&fit=crop"
          },
          {
            id: "kitson-401",
            name: "Room 401",
            capacity: 12,
            available: true,
            features: ["Whiteboard", "WiFi", "Power Outlets", "Projector", "Large Table"],
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
          }
        ]
      }
    ]
  }
];


