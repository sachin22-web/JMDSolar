import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  Users,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Package,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X
} from "lucide-react";

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0
  });

  useEffect(() => {
    // Fetch dashboard stats
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      // Fetch products count
      const productsResponse = await fetch('/api/products');
      const productsData = await productsResponse.json();

      setStats(prev => ({
        ...prev,
        totalProducts: productsData.count || 0,
        // Mock data for other stats
        totalOrders: 45,
        totalRevenue: 125000,
        totalUsers: 23
      }));
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  const seedSampleProducts = async () => {
    if (confirm('This will replace all existing products with sample products. Continue?')) {
      setSeeding(true);
      try {
        const response = await fetch('/api/seed-products', {
          method: 'POST'
        });
        const result = await response.json();

        if (result.success) {
          alert('Sample products added successfully!');
          fetchDashboardStats(); // Refresh stats
        } else {
          alert('Failed to add products: ' + result.message);
        }
      } catch (error) {
        console.error('Error seeding products:', error);
        alert('Error adding products');
      } finally {
        setSeeding(false);
      }
    }
  };

  const sidebarItems = [
    { icon: <BarChart3 size={20} />, label: "Dashboard", path: "/admin/dashboard", active: true },
    { icon: <Package size={20} />, label: "Products", path: "/admin/products" },
    { icon: <ShoppingBag size={20} />, label: "Orders", path: "/admin/orders" },
    { icon: <Users size={20} />, label: "Customers", path: "/admin/customers" },
    { icon: <Settings size={20} />, label: "Settings", path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`bg-white shadow-lg transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'} lg:w-64`}>
        <div className="flex items-center justify-between p-4 border-b">
          <div className={`flex items-center space-x-3 ${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
            <img 
              src="https://cdn.builder.io/api/v1/image/assets%2Fdfdc4fe1eccd411b9b686d6593e6dad1%2F828f368b85d64248badb3dd56b1044bd?format=webp&width=800" 
              alt="JMD Logo" 
              className="h-8 w-auto"
            />
            <div>
              <h1 className="font-bold text-lg text-[#183351]">Admin Panel</h1>
              <p className="text-xs text-gray-500">JMD Infinity Links</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-1 rounded-md hover:bg-gray-100"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="mt-8">
          {sidebarItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-[#33BDFF] transition-colors ${
                item.active ? 'bg-blue-50 text-[#33BDFF] border-r-2 border-[#33BDFF]' : ''
              }`}
            >
              {item.icon}
              <span className={`${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
                {item.label}
              </span>
            </Link>
          ))}
          
          <div className="mt-8 border-t pt-4">
            <Link
              to="/login"
              className="flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={20} />
              <span className={`${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
                Logout
              </span>
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#183351]">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your business.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Today</p>
              <p className="font-semibold">{new Date().toLocaleDateString('en-IN')}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProducts}</div>
              <p className="text-xs text-muted-foreground">
                Active products in inventory
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString('en-IN')}</div>
              <p className="text-xs text-muted-foreground">
                +8% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                +5 new this week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link to="/admin/products">
                <Button className="w-full justify-start bg-[#33BDFF] hover:bg-[#105399]">
                  <Package className="mr-2" size={16} />
                  Add New Product
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="mr-2" size={16} />
                View Reports
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="mr-2" size={16} />
                System Settings
              </Button>
              <Button
                onClick={seedSampleProducts}
                disabled={seeding}
                className="w-full justify-start bg-green-600 hover:bg-green-700 text-white"
              >
                <Package className="mr-2" size={16} />
                {seeding ? 'Adding Products...' : 'Add Sample Products (24 items)'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates and changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New product added</p>
                    <p className="text-xs text-gray-500">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Order #1234 completed</p>
                    <p className="text-xs text-gray-500">15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Low stock alert: Solar Panel</p>
                    <p className="text-xs text-gray-500">1 hour ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Sales and order trends over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <TrendingUp className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-500">Chart component will be integrated here</p>
                <p className="text-xs text-gray-400 mt-2">Use libraries like Chart.js or Recharts for visualization</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
