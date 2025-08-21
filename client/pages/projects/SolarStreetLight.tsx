import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import {
  Sun,
  Battery,
  Lightbulb,
  Shield,
  Clock,
  Leaf,
  Settings,
  Award,
  CheckCircle,
  MapPin,
  Calendar,
  Users
} from "lucide-react";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  inStock: boolean;
  createdAt: string;
}

export default function SolarStreetLight() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products/category/solar-street-light');
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Error fetching solar street light products:', error);
    } finally {
      setLoadingProducts(false);
    }
  };

  const features = [
    {
      icon: <Sun size={24} />,
      title: "Advanced Solar Panel",
      description: "High-efficiency monocrystalline solar panels with 25+ year lifespan"
    },
    {
      icon: <Battery size={24} />,
      title: "Lithium Battery",
      description: "Long-lasting LiFePO4 batteries with 5-8 years warranty"
    },
    {
      icon: <Lightbulb size={24} />,
      title: "LED Technology",
      description: "Energy-efficient LED lights with 50,000+ hours lifespan"
    },
    {
      icon: <Settings size={24} />,
      title: "Smart Control",
      description: "Intelligent PIR motion sensor and time control system"
    },
    {
      icon: <Shield size={24} />,
      title: "Weather Resistant",
      description: "IP65 waterproof rating, corrosion-resistant materials"
    },
    {
      icon: <Leaf size={24} />,
      title: "Eco-Friendly",
      description: "100% renewable energy, zero carbon emissions"
    }
  ];

  const specifications = [
    { label: "Solar Panel", value: "18V/80W Monocrystalline" },
    { label: "Battery", value: "12.8V/24Ah LiFePO4" },
    { label: "LED Power", value: "30W/40W/60W Options" },
    { label: "Lighting Time", value: "10-12 Hours" },
    { label: "Charging Time", value: "6-8 Hours" },
    { label: "Working Temperature", value: "-20°C to +60°C" },
    { label: "Luminous Flux", value: "3000-6000 Lumens" },
    { label: "Installation Height", value: "4-8 Meters" }
  ];

  const projects = [
    {
      name: "Smart City Rajasthan",
      location: "Jaipur, Rajasthan",
      lights: "2,500 Units",
      year: "2023",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      description: "Large-scale solar street lighting installation for smart city development"
    },
    {
      name: "Highway Lighting Project",
      location: "Delhi-Mumbai Expressway",
      lights: "1,800 Units",
      year: "2023",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
      description: "Comprehensive highway lighting solution with smart controls"
    },
    {
      name: "Rural Electrification",
      location: "Villages in UP",
      lights: "5,000 Units",
      year: "2024",
      image: "https://images.unsplash.com/photo-1509390458672-ce4ed1a33e69?w=400&h=300&fit=crop",
      description: "Bringing sustainable lighting to rural communities"
    },
    {
      name: "Industrial Area Lighting",
      location: "Gurgaon Industrial Zone",
      lights: "1,200 Units",
      year: "2024",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=300&fit=crop",
      description: "Industrial-grade solar lighting with motion sensors"
    },
    {
      name: "Residential Society",
      location: "Noida Sector-62",
      lights: "800 Units",
      year: "2024",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      description: "Modern residential lighting with aesthetic design"
    },
    {
      name: "Educational Campus",
      location: "Delhi University",
      lights: "600 Units",
      year: "2024",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop",
      description: "Campus-wide solar lighting for enhanced security"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
<div
  className="text-white py-20 bg-cover bg-center"
  style={{ backgroundImage: "url('/image/street.jpg')" }}
>
  <div className="max-w-7xl mx-auto px-4 text-center bg-black/40 p-8 rounded-xl">
    <h1 className="text-4xl md:text-5xl font-bold mb-6">
      SOLAR STREET LIGHT SOLUTIONS
    </h1>
    <p className="text-xl md:text-2xl max-w-4xl mx-auto mb-8">
      Illuminating the future with sustainable, intelligent solar street lighting systems
    </p>
    <div className="flex flex-wrap justify-center gap-4">
      <Button className="bg-white text-green-600 hover:bg-gray-100">
        Download Brochure
      </Button>
      <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
        Get Quote
      </Button>
    </div>
  </div>
</div>


      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-4">
              Advanced Solar Street Light Features
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our solar street lights combine cutting-edge technology with sustainable design
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#183351] mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-6">
                Technical Specifications
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Engineered for optimal performance and durability in all weather conditions
              </p>
              <div className="space-y-4">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-green-200">
                    <span className="font-medium text-[#183351]">{spec.label}:</span>
                    <span className="text-gray-600">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
           <div
  className="bg-white rounded-lg p-8 shadow-lg bg-cover bg-center"
  style={{ backgroundImage: "url('/image/sss.jpg')" }}
>
  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-6">
    <div className="grid grid-cols-2 gap-4">
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600">25+</div>
        <div className="text-sm text-gray-600">Years Lifespan</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600">IP65</div>
        <div className="text-sm text-gray-600">Weather Protection</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600">50K+</div>
        <div className="text-sm text-gray-600">LED Hours</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600">0%</div>
        <div className="text-sm text-gray-600">Carbon Emissions</div>
      </div>
    </div>
  </div>
</div>

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-4">
              Why Choose Our Solar Street Lights?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="text-green-600" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">100% Green Energy</h3>
              <p className="text-gray-600 text-sm">Zero electricity bills, complete energy independence</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Controls</h3>
              <p className="text-gray-600 text-sm">Automatic on/off, motion detection, dimming options</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-purple-600" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600 text-sm">ISI certified, international quality standards</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-red-600" size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Long Lifespan</h3>
              <p className="text-gray-600 text-sm">25+ years solar panel, 5+ years battery life</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      {/* <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-4">
              Our Solar Street Light Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Successfully illuminated thousands of locations across India with sustainable lighting solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#183351] mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {project.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-gray-600">
                      <MapPin size={16} className="mr-2 text-green-600" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Lightbulb size={16} className="mr-2 text-yellow-600" />
                      {project.lights} Installed
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar size={16} className="mr-2 text-blue-600" />
                      Completed in {project.year}
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <Button variant="outline" size="sm" className="w-full">
                      View Project Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-4">
              Our Solar Street Light Products
            </h2>
            <p className="text-lg text-gray-600">
              Browse our range of solar street lighting solutions
            </p>
          </div>

          {loadingProducts ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No solar street light products available yet.</p>
              <p className="text-sm text-gray-500">Products will appear here once added through the admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border">
                  <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <Sun className="text-green-600" size={48} />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#183351] mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-green-600">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        product.inStock
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {product.inStock ? 'Available' : 'Out of Stock'}
                      </span>
                    </div>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                      Get Quote for This Product
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Switch to Solar Street Lighting?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join thousands of satisfied customers who have made the smart choice for sustainable lighting
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              Get Free Consultation
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3">
              Call +91 7419193002
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
