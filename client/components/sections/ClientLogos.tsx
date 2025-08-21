import { useEffect, useState } from "react";

export default function ClientLogos() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Actual client projects from JMD portfolio
  const clients = [
    { name: "JMG Pvt. Ltd", logo: "JMG" },
    { name: "Sheeshpal University", logo: "SU" },
    { name: "SDS University", logo: "SDS" },
    { name: "Raja Automobiles", logo: "RA" },
    { name: "Ams Overseas", logo: "AO" },
    { name: "Radha Soami", logo: "RS" },
    { name: "Agricultural Projects", logo: "AG" },
    { name: "Residential Clients", logo: "RC" },
    { name: "Commercial Projects", logo: "CP" },
    { name: "Industrial Solar", logo: "IS" },
    { name: "Educational Sector", logo: "ES" },
    { name: "Healthcare Solar", logo: "HS" },
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-[#757F95] font-medium text-sm uppercase tracking-wider mb-4">
            Trusted Solar Partner
          </div>
          <h2 className="text-3xl font-bold text-[#183351] mb-4">
            Our <span className="text-[#33BDFF]">Project Portfolio</span>
          </h2>
          <p className="text-[#757F95] max-w-2xl mx-auto">
            From universities to industrial facilities, we've delivered reliable
            solar solutions across diverse sectors with proven results.
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <div
              key={index}
              className={`group flex items-center justify-center transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="w-20 h-20 bg-[#F6F6F6] rounded-xl flex items-center justify-center group-hover:bg-[#33BDFF] group-hover:text-white transition-all duration-300 border border-gray-200 group-hover:border-[#33BDFF]">
                <span className="font-bold text-lg text-[#183351] group-hover:text-white">
                  {client.logo}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Animated Logos Carousel */}
        <div className="mt-16 overflow-hidden">
          <div className="flex animate-scroll space-x-16">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-24 h-24 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-200 hover:border-[#33BDFF] hover:bg-[#33BDFF] hover:text-white transition-all duration-300"
              >
                <span className="font-bold text-xl text-[#183351] hover:text-white">
                  {client.logo}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">100+</div>
            <div className="text-sm text-[#757F95]">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">500+</div>
            <div className="text-sm text-[#757F95]">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">15+</div>
            <div className="text-sm text-[#757F95]">Industry Sectors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">99%</div>
            <div className="text-sm text-[#757F95]">Success Rate</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-[#757F95] mb-6">
            Ready to join our list of satisfied clients?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300">
              Start Your Project
            </button>
            <button className="border border-[#33BDFF] text-[#33BDFF] hover:bg-[#33BDFF] hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300">
              View Case Studies
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
