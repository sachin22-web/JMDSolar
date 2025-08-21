import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Building2,
  Camera,
  Lightbulb,
  Zap,
  Hammer,
  Shield,
  Sun,
  Wrench,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Building2 className="text-white" size={32} />,
      title: "Construction Services",
      description:
        "Complete building and infrastructure construction projects with modern techniques and quality materials.",
      bgColor: "bg-[#105399]",
      features: [
        "Residential Buildings",
        "Commercial Spaces",
        "Infrastructure Development",
      ],
    },
    {
      icon: <Camera className="text-white" size={32} />,
      title: "CCTV Security Systems",
      description:
        "Advanced surveillance solutions with high-definition cameras and remote monitoring capabilities.",
      bgColor: "bg-[#183351]",
      features: ["HD Surveillance", "Remote Monitoring", "Security Analysis"],
    },
    {
      icon: <Lightbulb className="text-white" size={32} />,
      title: "Street Lighting Solutions",
      description:
        "Energy-efficient LED street lighting systems with smart controls and automated features.",
      bgColor: "bg-[#105399]",
      features: ["LED Technology", "Smart Controls", "Energy Efficient"],
    },
    {
      icon: <Sun className="text-white" size={32} />,
      title: "Solar Energy Systems",
      description:
        "Complete solar panel installation and renewable energy solutions for residential and commercial needs.",
      bgColor: "bg-[#183351]",
      features: ["Solar Installation", "Energy Storage", "Grid Connection"],
    },
    {
      icon: <Shield className="text-white" size={32} />,
      title: "Project Management",
      description:
        "Professional project management services ensuring timely delivery and quality execution.",
      bgColor: "bg-[#105399]",
      features: ["Timeline Management", "Quality Control", "Budget Planning"],
    },
    {
      icon: <Wrench className="text-white" size={32} />,
      title: "Maintenance & Support",
      description:
        "Comprehensive maintenance services for all our installations with 24/7 technical support.",
      bgColor: "bg-[#33BDFF]",
      features: ["Regular Maintenance", "Emergency Support", "System Upgrades"],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#33BDFF]/10 rounded-full text-[#105399] text-sm font-medium mb-6">
            🚀 Our Services
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#183351] mb-6 leading-tight">
            Complete Infrastructure
            <span className="block text-[#33BDFF]">Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From construction to security, lighting to solar energy - we provide
            comprehensive infrastructure solutions that build tomorrow's world
            today.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Service Content */}
              <div className="p-8">
                <div
                  className={`w-16 h-16 ${service.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-[#183351] mb-4 group-hover:text-[#105399] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <div className="w-1.5 h-1.5 bg-[#33BDFF] rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="ghost"
                  className="text-[#105399] hover:text-[#33BDFF] p-0 h-auto font-semibold group"
                >
                  Learn More
                  <ArrowRight
                    size={16}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </Button>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#105399]/5 to-[#33BDFF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold text-[#183351] mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get in touch with our expert team to discuss your infrastructure
            needs and receive a customized solution proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-[#105399] hover:bg-gray-100 px-8 py-4 rounded-full font-semibold"
            >
              Get Free Quote
              <ArrowRight size={20} className="ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#105399] px-8 py-4 rounded-full font-semibold"
            >
              View All Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
