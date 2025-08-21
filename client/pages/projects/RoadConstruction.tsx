import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Truck } from "lucide-react";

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

export default function RoadConstruction() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products/category/road-construction');
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Error fetching road construction products:', error);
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
  style={{ backgroundImage: "url('/image/road.jpg')" }}
>
  <div className="max-w-7xl mx-auto px-4 text-center bg-black/40 p-8 rounded-xl">
    <h1 className="text-4xl md:text-5xl font-bold mb-6">
      ROAD CONSTRUCTION
    </h1>
    <p className="text-xl md:text-2xl max-w-3xl mx-auto">
      Building durable and modern road infrastructure for seamless transportation networks
    </p>
  </div>
</div>

      {/* Projects Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((project) => (
              <div key={project} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <span className="text-gray-600 text-lg font-semibold">Road Project {project}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#183351] mb-2">
                    Highway Construction {project}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Modern road construction with advanced materials and sustainable engineering practices.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[#33BDFF] font-semibold">Location: Gujarat</span>
                    <button className="text-[#33BDFF] hover:text-[#105399] font-medium">
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </div>

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-4">
              Our Road Construction Products
            </h2>
            <p className="text-lg text-gray-600">
              Quality construction materials and equipment for road development
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No road construction products available yet.</p>
              <p className="text-sm text-gray-500">Products will appear here once added through the admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border">
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <Truck className="text-gray-600" size={48} />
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
                      <span className="text-2xl font-bold text-gray-700">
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
                    <Button className="w-full bg-gray-700 hover:bg-gray-800 text-white">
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
