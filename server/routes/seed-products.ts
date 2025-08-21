import { RequestHandler } from "express";
import { getProductsCollection } from "../lib/mongodb";

export const seedProducts: RequestHandler = async (req, res) => {
  try {
    const collection = await getProductsCollection();
    
    // Clear existing products
    await collection.deleteMany({});
    
    const sampleProducts = [
      // Power Project Products
      {
        name: "1000KW Solar Power Plant",
        description: "Complete solar power plant with 1000KW capacity including panels, inverters, mounting structures, and grid connection systems. Ideal for industrial and commercial applications.",
        price: 5500000,
        category: "power-project",
        image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "500KW Grid-Tie Inverter System",
        description: "High-efficiency grid-tie inverter system with MPPT technology, remote monitoring capabilities, and weather-resistant design for optimal power conversion.",
        price: 850000,
        category: "power-project",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Power Distribution Panel 1000A",
        description: "Industrial-grade power distribution panel with 1000A capacity, multiple protection systems, and digital monitoring for safe power distribution.",
        price: 125000,
        category: "power-project",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Transformer 1000KVA",
        description: "Oil-filled power transformer 1000KVA with high efficiency, low noise operation, and advanced cooling system for power grid applications.",
        price: 450000,
        category: "power-project",
        image: "https://images.unsplash.com/photo-1473091534298-04dcbce3278c?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Diesel Generator 500KW",
        description: "Backup diesel generator with 500KW capacity, automatic start system, fuel monitoring, and weather-proof enclosure for reliable power backup.",
        price: 750000,
        category: "power-project",
        image: "https://images.unsplash.com/photo-1559029315-bddb8b6c367c?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "UPS System 100KVA",
        description: "Uninterruptible power supply system with 100KVA capacity, battery backup, surge protection, and intelligent power management for critical loads.",
        price: 320000,
        category: "power-project",
        image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // Solar Street Light Products
      {
        name: "60W LED Solar Street Light",
        description: "High-efficiency 60W LED solar street light with motion sensor, lithium battery, and smart controller. Perfect for roads, parks, and residential areas.",
        price: 15000,
        category: "solar-street-light",
        image: "https://images.unsplash.com/photo-1509390458672-ce4ed1a33e69?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "100W All-in-One Solar Light",
        description: "Integrated 100W solar street light with built-in lithium battery, smart control system, and IP65 waterproof rating for outdoor applications.",
        price: 22000,
        category: "solar-street-light",
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "80W Solar Garden Light",
        description: "Decorative 80W solar garden light with artistic design, warm white LED, automatic dusk-to-dawn operation, and weather-resistant construction.",
        price: 18000,
        category: "solar-street-light",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "120W Highway Solar Light",
        description: "Heavy-duty 120W solar street light designed for highways and main roads with high-capacity battery and extended lighting duration.",
        price: 28000,
        category: "solar-street-light",
        image: "https://images.unsplash.com/photo-1597149960939-42c84e98666a?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "50W Compact Solar Light",
        description: "Compact 50W solar street light ideal for walkways and smaller areas with energy-efficient LED and long-lasting lithium battery.",
        price: 12000,
        category: "solar-street-light",
        image: "https://images.unsplash.com/photo-1590874315490-2add92da9ca9?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "200W Industrial Solar Light",
        description: "Industrial-grade 200W solar street light with high-power LED array, robust construction, and advanced power management for large area lighting.",
        price: 35000,
        category: "solar-street-light",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // CCTV Camera Installation Products
      {
        name: "4MP IP Dome Camera",
        description: "High-resolution 4MP IP dome camera with night vision, motion detection, weather-resistant housing, and mobile app connectivity.",
        price: 8500,
        category: "cctv-camera-installation",
        image: "https://images.unsplash.com/photo-1558522195-e1201b090344?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "8MP PTZ Security Camera",
        description: "Professional 8MP PTZ camera with 360-degree rotation, optical zoom, intelligent tracking, and advanced night vision technology.",
        price: 25000,
        category: "cctv-camera-installation",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "16-Channel NVR System",
        description: "Network video recorder with 16-channel support, 4TB storage, remote access, and AI-powered video analytics for comprehensive surveillance.",
        price: 35000,
        category: "cctv-camera-installation",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Wireless Security Camera Kit",
        description: "Complete wireless security system with 8 cameras, central hub, mobile monitoring, and easy installation for home and office security.",
        price: 45000,
        category: "cctv-camera-installation",
        image: "https://images.unsplash.com/photo-1558522195-e1201b090344?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Solar Powered CCTV Camera",
        description: "Off-grid solar powered security camera with 4G connectivity, long-range transmission, and weatherproof design for remote locations.",
        price: 18000,
        category: "cctv-camera-installation",
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Access Control System",
        description: "Advanced access control system with facial recognition, card reader, biometric scanner, and integration with CCTV surveillance.",
        price: 65000,
        category: "cctv-camera-installation",
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },

      // Road Construction Products
      {
        name: "Asphalt Mixing Plant 120 TPH",
        description: "Mobile asphalt mixing plant with 120 TPH capacity, computerized control system, dust collection, and fuel-efficient burner for road construction.",
        price: 8500000,
        category: "road-construction",
        image: "https://images.unsplash.com/photo-1581094372494-09b993c3b4ba?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Road Roller 12-Ton",
        description: "Heavy-duty 12-ton road roller with vibration system, ROPS cabin, efficient hydraulics, and precision controls for road compaction.",
        price: 2800000,
        category: "road-construction",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Concrete Paver Machine",
        description: "Advanced concrete paver for highway construction with GPS guidance, automatic grade control, and high-precision laying capabilities.",
        price: 5500000,
        category: "road-construction",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Excavator 320HP",
        description: "Heavy-duty excavator with 320HP engine, advanced hydraulics, GPS tracking, and multiple attachment options for road construction projects.",
        price: 4200000,
        category: "road-construction",
        image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Road Marking Machine",
        description: "Thermoplastic road marking machine with precision application, GPS guidance, and multi-color marking capability for road safety lines.",
        price: 850000,
        category: "road-construction",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: "Bridge Construction Crane",
        description: "Specialized bridge construction crane with 200-ton capacity, extended reach, precision controls, and safety systems for bridge projects.",
        price: 12000000,
        category: "road-construction",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    // Insert all products
    const result = await collection.insertMany(sampleProducts);
    
    res.json({
      success: true,
      message: `${result.insertedCount} products added successfully`,
      categories: {
        'power-project': 6,
        'solar-street-light': 6,
        'cctv-camera-installation': 6,
        'road-construction': 6
      }
    });

  } catch (error) {
    console.error('Error seeding products:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to seed products',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
