import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Grid,
  Building,
  Home,
  Factory,
  Camera,
} from "lucide-react";

export default function ProductsServices() {
  const [activeCategory, setActiveCategory] = useState("All");

  const productCategories = [
    { id: "All", label: "All Solutions", icon: <Grid size={20} /> },
    { id: "Construction", label: "Construction", icon: <Building size={20} /> },
    { id: "Security", label: "CCTV Security", icon: <Camera size={20} /> },
    { id: "Lighting", label: "Street Lighting", icon: <Home size={20} /> },
    { id: "Solar", label: "Solar Energy", icon: <Factory size={20} /> },
  ];

  const productGallery = [
    {
      title: "Residential Buildings",
      category: "Construction",
      description: "Complete residential construction projects",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "Commercial Spaces",
      category: "Construction",
      description: "Modern commercial building solutions",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "CCTV Surveillance",
      category: "Security",
      description: "Advanced security camera systems",
      image:
        "./image/cc.jpg",
    },
    {
      title: "Access Control",
      category: "Security",
      description: "Integrated access control solutions",
      image:
        "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "LED Street Lights",
      category: "Lighting",
      description: "Energy-efficient street lighting",
      image:
        "./image/l.jpeg",
    },
    {
      title: "Smart Lighting",
      category: "Lighting",
      description: "Intelligent lighting control systems",
      image:
        "./image/ss.jpg",
    },
    {
      title: "Solar Panel Installation",
      category: "Solar",
      description: "Residential and commercial solar systems",
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop&crop=focalpoint",
    },
    {
      title: "Solar Maintenance",
      category: "Solar",
      description: "Professional solar system maintenance",
      image:
        "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&h=600&fit=crop&crop=focalpoint",
    },
  ];

  const services = [
    {
      title: "Construction",
      description: "Complete building and infrastructure construction",
      icon: "🏗️",
    },
    {
      title: "CCTV Security",
      description: "Advanced surveillance and security systems",
      icon: "📹",
    },
    {
      title: "Street Lighting",
      description: "LED and smart lighting solutions",
      icon: "💡",
    },
    {
      title: "Solar Energy",
      description: "Solar panel installation and maintenance",
      icon: "☀️",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#105399] to-[#33BDFF]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 text-white">
          <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-6">
            🎯 Our Portfolio
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Complete Infrastructure
            <span className="block text-[#FFE066]">Solutions</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Explore our comprehensive range of infrastructure solutions designed
            to meet diverse project requirements across multiple industries.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {productCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                activeCategory === category.id
                  ? "bg-white text-[#105399] shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {category.icon}
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Product Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {productGallery
            .filter(
              (item) =>
                activeCategory === "All" || item.category === activeCategory,
            )
            .map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-medium hover:shadow-strong transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#183351] mb-2 group-hover:text-[#105399] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#105399]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
        </div>

        {/* Services Overview */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
          <h3 className="text-3xl font-bold text-[#183351] mb-4">
            Our Project Portfolio
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl">
            Discover the breadth of our expertise through our diverse project
            portfolio spanning construction, security, lighting, and renewable
            energy solutions.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white/10 rounded-xl border border-white/20 hover:bg-white/20 transition-colors duration-300"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {service.title}
                </h4>
                <p className="text-blue-100 text-sm">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <h4 className="text-2xl font-bold text-[#183351] mb-4">
              Need a Custom Infrastructure Solution?
            </h4>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Our expert team can design and implement tailored solutions for
              your specific project requirements.
            </p>
            <Button
              size="lg"
              className="bg-white text-[#105399] hover:bg-gray-100 px-8 py-4 rounded-full font-semibold"
            >
              Discuss Your Project
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
