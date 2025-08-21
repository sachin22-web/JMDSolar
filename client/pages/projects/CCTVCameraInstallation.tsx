import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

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

export default function CCTVCameraInstallation() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products/category/cctv-camera-installation');
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Error fetching CCTV products:', error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {/* Hero Section */}
     <div
  className="text-white py-20 bg-cover bg-center"
  style={{ backgroundImage: "url('/image/camera.jpg')" }}
>
  <div className="max-w-7xl mx-auto px-4 text-center bg-black/40 p-8 rounded-xl">
    <h1 className="text-4xl md:text-5xl font-bold mb-6">
      CCTV CAMERA INSTALLATION
    </h1>
    <p className="text-xl md:text-2xl max-w-3xl mx-auto">
      Advanced security surveillance systems for comprehensive monitoring and protection
    </p>
  </div>
</div>

      {/* Projects Section */}
      {/* <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((project) => (
              <div key={project} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                  <span className="text-red-600 text-lg font-semibold">CCTV Project {project}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#183351] mb-2">
                    Security System Installation {project}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    High-definition CCTV surveillance systems with 24/7 monitoring and remote access capabilities.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[#33BDFF] font-semibold">Location: Delhi</span>
                    <button className="text-[#33BDFF] hover:text-[#105399] font-medium">
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-4">
              Our CCTV Security Products
            </h2>
            <p className="text-lg text-gray-600">
              Professional security solutions for comprehensive monitoring
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No CCTV products available yet.</p>
              <p className="text-sm text-gray-500">Products will appear here once added through the admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border">
                  <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <Shield className="text-red-600" size={48} />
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
                      <span className="text-2xl font-bold text-red-600">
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
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                      Get Quote for This Product
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
