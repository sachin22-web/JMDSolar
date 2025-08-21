import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Zap, Calendar, Building } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      client: "JG Solar",
      location: "Kaithal, Haryana",
      capacity: "85 kWp",
      type: "Ground Mount",
      year: "2020",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F97460c949b3d479b8b8e35684ec339f4%2F036349460afc4171b8a97e268c6eaec4?format=webp&width=800",
      category: "Commercial",
    },
    {
      id: 2,
      client: "JMG Pvt. Ltd",
      location: "Ballabgarh, Haryana",
      capacity: "Multiple kWp",
      type: "Tin Sheet",
      year: "2019",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F97460c949b3d479b8b8e35684ec339f4%2Facc1a0fb84a949a2ac58815ca369ba12?format=webp&width=800",
      category: "Industrial",
    },
    {
      id: 3,
      client: "Sheeshpal University",
      location: "Gian DISTT",
      capacity: "100+ kWp",
      type: "Tin Sheet",
      year: "2018",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F97460c949b3d479b8b8e35684ec339f4%2F9c82aa87dc3b4ef1bd8ac7ee6b1169df?format=webp&width=800",
      category: "Educational",
    },
    {
      id: 4,
      client: "Ams Overseas",
      location: "Ludhiana, Punjab",
      capacity: "135 kWp",
      type: "RCC",
      year: "2017",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F97460c949b3d479b8b8e35684ec339f4%2Fd458a52a998e48a4be51f3f38f0f22e8?format=webp&width=800",
      category: "Commercial",
    },
    {
      id: 5,
      client: "Raja Automobiles",
      location: "Ludhiana",
      capacity: "100HP",
      type: "Super Structure",
      year: "2019",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F97460c949b3d479b8b8e35684ec339f4%2Fa5a789a136854305af3c980dc7e14495?format=webp&width=800",
      category: "Automotive",
    },
    {
      id: 6,
      client: "Industrial Project",
      location: "Punjab",
      capacity: "Multiple MW",
      type: "Ground Mount",
      year: "2020",
      image:
        "https://cdn.builder.io/api/v1/image/assets%2F97460c949b3d479b8b8e35684ec339f4%2F538e9a0eea554d94abced39bf99fb649?format=webp&width=800",
      category: "Industrial",
    },
  ];

  const categories = [
    "All",
    "Commercial",
    "Industrial",
    "Educational",
    "Automotive",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#33BDFF] font-semibold text-lg mb-4">
            Our Portfolio
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
            Successful Solar
            <span className="block text-[#33BDFF]">
              Project Implementations
            </span>
          </h2>
          <p className="text-lg text-[#757F95] max-w-3xl mx-auto leading-relaxed">
            Explore our diverse portfolio of completed solar projects across
            various sectors, demonstrating our expertise in delivering reliable
            energy solutions.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-6 py-3 rounded-full border border-[#33BDFF] text-[#33BDFF] hover:bg-[#33BDFF] hover:text-white transition-all duration-300 font-medium"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.client} Solar Project`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#33BDFF] text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-[#183351] px-3 py-1 rounded-full text-sm font-bold">
                    {project.capacity}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#183351] mb-3 group-hover:text-[#33BDFF] transition-colors duration-300">
                  {project.client}
                </h3>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center space-x-2 text-[#757F95] text-sm">
                    <MapPin size={16} className="text-[#33BDFF]" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#757F95] text-sm">
                    <Building size={16} className="text-[#33BDFF]" />
                    <span>{project.type} Installation</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#757F95] text-sm">
                    <Calendar size={16} className="text-[#33BDFF]" />
                    <span>Completed in {project.year}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full group-hover:bg-[#33BDFF] group-hover:text-white group-hover:border-[#33BDFF] transition-all duration-300"
                >
                  View Details
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Portfolio Statistics</h3>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Our track record speaks for itself with successful installations
              across multiple states.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">500+</div>
              <div className="text-sm text-blue-100">kWp Installed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">20+</div>
              <div className="text-sm text-blue-100">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">5+</div>
              <div className="text-sm text-blue-100">States Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#FFE066] mb-2">100%</div>
              <div className="text-sm text-blue-100">Success Rate</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-3xl font-bold text-[#183351] mb-4">
            Ready to Start Your Solar Journey?
          </h3>
          <p className="text-lg text-[#757F95] mb-8 max-w-2xl mx-auto">
            Join our growing list of satisfied clients who are saving money and
            contributing to a cleaner environment with our solar solutions.
          </p>
          <Button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full">
            Get Your Free Quote
            <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
