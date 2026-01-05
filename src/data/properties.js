// Mock Commercial Property Data for Sri Lanka
export const properties = [
  {
    id: 1,
    title: "Luxury Boutique Hotel",
    type: "Hotel",
    location: "Colombo 03, Sri Lanka",
    district: "Colombo",
    price: 850000000, // LKR
    priceType: "sale",
    area: 25000, // sq ft
    landArea: 45, // perches
    description: "Premium boutique hotel with 35 rooms, rooftop restaurant, and spa facilities. Prime Kollupitiya location with high occupancy rates.",
    features: ["35 Rooms", "Rooftop Restaurant", "Spa & Wellness", "Conference Hall", "Parking for 50"],
    logistics: {
      roadWidth: 40, // feet
      containerAccess: true,
      heavyVehicleAccess: true
    },
    zoning: "Commercial",
    roi: {
      expectedRent: 4500000, // monthly
      occupancyRate: 78,
      yearlyReturn: 6.4
    },
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800"
    ],
    coordinates: [6.9147, 79.8529],
    yearBuilt: 2018,
    floors: 8,
    status: "available",
    featured: true
  },
  {
    id: 2,
    title: "Industrial Warehouse Complex",
    type: "Warehouse",
    location: "Kelaniya, Sri Lanka",
    district: "Gampaha",
    price: 320000000,
    priceType: "sale",
    area: 45000,
    landArea: 120,
    description: "Modern warehouse with high ceilings, loading docks, and excellent highway connectivity. Ideal for logistics and distribution.",
    features: ["45ft Ceiling Height", "8 Loading Docks", "Heavy Floor Loading", "24/7 Security", "Office Space"],
    logistics: {
      roadWidth: 35,
      containerAccess: true,
      heavyVehicleAccess: true,
      turningRadius: 50
    },
    zoning: "Industrial",
    roi: {
      expectedRent: 1800000,
      occupancyRate: 95,
      yearlyReturn: 6.8
    },
    images: [
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
      "https://images.unsplash.com/photo-1565610222536-ef125c59da2e?w=800"
    ],
    coordinates: [6.9550, 79.9200],
    yearBuilt: 2020,
    floors: 1,
    status: "available",
    featured: true
  },
  {
    id: 3,
    title: "Premium Office Tower - Floor",
    type: "Office",
    location: "Colombo 02, Sri Lanka",
    district: "Colombo",
    price: 15000000,
    priceType: "lease",
    priceUnit: "yearly",
    area: 8500,
    description: "Full floor in Grade A office building with panoramic city views. Modern fit-out, central AC, and premium amenities.",
    features: ["City Views", "Central AC", "Fiber Optic", "Generator Backup", "Gym Access"],
    logistics: {
      roadWidth: 50,
      containerAccess: false,
      heavyVehicleAccess: true
    },
    zoning: "Commercial",
    roi: {
      expectedRent: 1250000,
      occupancyRate: 92,
      yearlyReturn: 0
    },
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=800",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
    ],
    coordinates: [6.9320, 79.8450],
    yearBuilt: 2021,
    floors: 22,
    floorNumber: 15,
    status: "available",
    featured: true
  },
  {
    id: 4,
    title: "Manufacturing Factory",
    type: "Factory",
    location: "Horana, Sri Lanka",
    district: "Kalutara",
    price: 450000000,
    priceType: "sale",
    area: 65000,
    landArea: 200,
    description: "Fully equipped manufacturing facility with heavy power supply, water treatment, and worker amenities. BOI approved zone.",
    features: ["1MW Power Supply", "Water Treatment", "Worker Canteen", "Admin Block", "Waste Management"],
    logistics: {
      roadWidth: 30,
      containerAccess: true,
      heavyVehicleAccess: true,
      turningRadius: 60
    },
    zoning: "Industrial",
    roi: {
      expectedRent: 2500000,
      occupancyRate: 100,
      yearlyReturn: 6.7
    },
    images: [
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800"
    ],
    coordinates: [6.7170, 80.0620],
    yearBuilt: 2015,
    floors: 2,
    status: "available",
    featured: false
  },
  {
    id: 5,
    title: "Retail Complex with Parking",
    type: "Retail",
    location: "Nugegoda, Sri Lanka",
    district: "Colombo",
    price: 580000000,
    priceType: "sale",
    area: 35000,
    landArea: 85,
    description: "High-traffic retail complex with anchor tenant and multi-level parking. Prime junction location with excellent visibility.",
    features: ["Anchor Tenant Space", "Food Court", "Multi-level Parking", "Escalators", "Central AC"],
    logistics: {
      roadWidth: 45,
      containerAccess: true,
      heavyVehicleAccess: true
    },
    zoning: "Commercial",
    roi: {
      expectedRent: 3200000,
      occupancyRate: 88,
      yearlyReturn: 6.6
    },
    images: [
      "https://images.unsplash.com/photo-1555529902-5261145633bf?w=800",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800",
      "https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800"
    ],
    coordinates: [6.8720, 79.8890],
    yearBuilt: 2019,
    floors: 5,
    status: "available",
    featured: true
  },
  {
    id: 6,
    title: "Beach Resort & Spa",
    type: "Hotel",
    location: "Bentota, Sri Lanka",
    district: "Galle",
    price: 1200000000,
    priceType: "sale",
    area: 42000,
    landArea: 350,
    description: "Beachfront resort with 65 rooms, private beach access, multiple restaurants, and world-class spa. High tourist demand area.",
    features: ["65 Rooms", "Private Beach", "3 Restaurants", "Infinity Pool", "Water Sports"],
    logistics: {
      roadWidth: 25,
      containerAccess: false,
      heavyVehicleAccess: true
    },
    zoning: "Tourism",
    roi: {
      expectedRent: 8500000,
      occupancyRate: 72,
      yearlyReturn: 5.8
    },
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
    ],
    coordinates: [6.4260, 79.9980],
    yearBuilt: 2016,
    floors: 4,
    status: "available",
    featured: true
  },
  {
    id: 7,
    title: "Cold Storage Facility",
    type: "Warehouse",
    location: "Peliyagoda, Sri Lanka",
    district: "Gampaha",
    price: 280000000,
    priceType: "sale",
    area: 28000,
    landArea: 75,
    description: "Temperature-controlled cold storage with multiple zones. Ideal for food distribution and pharmaceutical storage.",
    features: ["Multi-zone Cooling", "Blast Freezers", "Loading Bays", "Generator Backup", "24/7 Monitoring"],
    logistics: {
      roadWidth: 30,
      containerAccess: true,
      heavyVehicleAccess: true
    },
    zoning: "Industrial",
    roi: {
      expectedRent: 1650000,
      occupancyRate: 98,
      yearlyReturn: 7.1
    },
    images: [
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800",
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800"
    ],
    coordinates: [6.9610, 79.8820],
    yearBuilt: 2021,
    floors: 1,
    status: "available",
    featured: false
  },
  {
    id: 8,
    title: "Tech Park Office Space",
    type: "Office",
    location: "Malabe, Sri Lanka",
    district: "Colombo",
    price: 8500000,
    priceType: "lease",
    priceUnit: "yearly",
    area: 5500,
    description: "Modern tech park office with open floor plan, high-speed connectivity, and collaborative spaces. Ideal for IT companies.",
    features: ["Open Plan", "Meeting Pods", "Cafeteria", "Fiber Internet", "Bike Parking"],
    logistics: {
      roadWidth: 35,
      containerAccess: false,
      heavyVehicleAccess: true
    },
    zoning: "Commercial",
    roi: {
      expectedRent: 710000,
      occupancyRate: 95,
      yearlyReturn: 0
    },
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800"
    ],
    coordinates: [6.9050, 79.9560],
    yearBuilt: 2022,
    floors: 6,
    floorNumber: 3,
    status: "available",
    featured: false
  },
  {
    id: 9,
    title: "Shopping Mall Investment",
    type: "Retail",
    location: "Kandy, Sri Lanka",
    district: "Kandy",
    price: 920000000,
    priceType: "sale",
    area: 75000,
    landArea: 150,
    description: "Established shopping mall in Kandy city center. Mix of retail, F&B, and entertainment. Strong footfall with established tenants.",
    features: ["Cinema Complex", "Food Court", "Kids Zone", "500 Car Parking", "Event Space"],
    logistics: {
      roadWidth: 40,
      containerAccess: true,
      heavyVehicleAccess: true
    },
    zoning: "Commercial",
    roi: {
      expectedRent: 5800000,
      occupancyRate: 91,
      yearlyReturn: 7.6
    },
    images: [
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800",
      "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=800"
    ],
    coordinates: [7.2906, 80.6337],
    yearBuilt: 2017,
    floors: 6,
    status: "available",
    featured: true
  },
  {
    id: 10,
    title: "Garment Factory",
    type: "Factory",
    location: "Avissawella, Sri Lanka",
    district: "Colombo",
    price: 380000000,
    priceType: "sale",
    area: 55000,
    landArea: 180,
    description: "Operational garment factory with skilled workforce. Includes cutting, sewing, and finishing sections. Export-ready facility.",
    features: ["Production Lines", "Quality Lab", "Staff Quarters", "Water Recycling", "Solar Power"],
    logistics: {
      roadWidth: 28,
      containerAccess: true,
      heavyVehicleAccess: true
    },
    zoning: "Industrial",
    roi: {
      expectedRent: 2200000,
      occupancyRate: 100,
      yearlyReturn: 6.9
    },
    images: [
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800",
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800"
    ],
    coordinates: [6.9530, 80.2140],
    yearBuilt: 2014,
    floors: 3,
    status: "available",
    featured: false
  }
];

// Property Types for filters
export const propertyTypes = [
  { value: "all", label: "All Types" },
  { value: "Hotel", label: "Hotels & Resorts" },
  { value: "Warehouse", label: "Warehouses" },
  { value: "Office", label: "Office Spaces" },
  { value: "Factory", label: "Factories" },
  { value: "Retail", label: "Retail & Malls" }
];

// Districts for filters
export const districts = [
  { value: "all", label: "All Districts" },
  { value: "Colombo", label: "Colombo" },
  { value: "Gampaha", label: "Gampaha" },
  { value: "Kalutara", label: "Kalutara" },
  { value: "Kandy", label: "Kandy" },
  { value: "Galle", label: "Galle" }
];

// Format price for display
export const formatPrice = (price, type = "sale") => {
  if (price >= 1000000000) {
    return `Rs. ${(price / 1000000000).toFixed(1)}B`;
  } else if (price >= 1000000) {
    return `Rs. ${(price / 1000000).toFixed(0)}M`;
  } else if (price >= 1000) {
    return `Rs. ${(price / 1000).toFixed(0)}K`;
  }
  return `Rs. ${price}`;
};

// Format area for display
export const formatArea = (area) => {
  return `${area.toLocaleString()} sq ft`;
};
