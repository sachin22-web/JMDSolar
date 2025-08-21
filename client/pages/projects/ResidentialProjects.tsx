export default function ResidentialProjects() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-[#33BDFF] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Residential Projects
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Creating comfortable and modern living spaces with innovative design and quality construction
          </p>
        </div>
      </div>

      {/* Projects Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((project) => (
              <div key={project} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <span className="text-blue-600 text-lg font-semibold">Project Image {project}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#183351] mb-2">
                    Luxury Villa Project {project}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Modern residential complex with premium amenities and sustainable design features.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[#33BDFF] font-semibold">Location: Mumbai</span>
                    <button className="text-[#33BDFF] hover:text-[#105399] font-medium">
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
