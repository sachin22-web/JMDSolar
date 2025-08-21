import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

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

export default function PowerProject() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products/category/power-project');
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Error fetching power project products:', error);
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
  style={{ backgroundImage: "url('/image/solar.jpg')" }}
>
  <div className="max-w-7xl mx-auto px-4 text-center bg-black/40 p-8 rounded-xl">
    <h1 className="text-4xl md:text-5xl font-bold mb-6">POWER PROJECT</h1>
    <p className="text-xl md:text-2xl max-w-3xl mx-auto">
      Delivering reliable and efficient power solutions for sustainable energy infrastructure
    </p>
  </div>
</div>


      {/* Products Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#183351] mb-4">
              Our Power Project Products
            </h2>
            <p className="text-lg text-gray-600">
              Explore our range of power project solutions and equipment
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No power project products available yet.</p>
              <p className="text-sm text-gray-500">Products will appear here once added through the admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-yellow-600 text-lg font-semibold">Power Equipment</span>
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
                      <span className="text-2xl font-bold text-[#33BDFF]">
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
                    <Button className="w-full bg-[#33BDFF] hover:bg-[#105399] text-white"   >
                      Get Quote for This Product
                      
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
