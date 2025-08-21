import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  ChevronDown,
} from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(null);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact" },
  ];

  const projectItems = [
    { path: "/projects/power-project", label: "POWER PROJECT" },
    { path: "/projects/solar-street-light", label: "SOLAR STREET LIGHT" },
    { path: "/projects/cctv-camera-installation", label: "CCTV CAMERA INSTALLATION" },
    { path: "/projects/road-construction", label: "ROAD CONSTRUCTION" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-[#105399] text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>+91 7419193002</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={14} />
              <span>jmdinfinitylinks@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={14} />
              <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span>Follow Us:</span>
            <div className="flex space-x-2">
              <a
                href="https://www.facebook.com/profile.php?id=61577766638329"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://instagram.com/jmdinfinitylinks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://twitter.com/jmdinfinitylinks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-6 h-6 bg-white/20 rounded flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <Twitter size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="./image/logo.png"
                alt="JMD Infinity Links Logo"
                className="h-12 w-auto"
              />
              <div>
                <div className="font-bold text-xl text-[#183351]">
                  JMD INFINITY LINKS
                </div>
                <div className="text-xs text-gray-600">Private Limited</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? "text-[#33BDFF] border-b-2 border-[#33BDFF] pb-1"
                      : "text-[#183351] hover:text-[#33BDFF]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Projects Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center space-x-1 font-medium text-[#183351] hover:text-[#33BDFF] transition-colors duration-200"
                  onClick={() => setIsProjectsOpen(!isProjectsOpen)}
                  onMouseEnter={() => {
                    if (dropdownTimeout) clearTimeout(dropdownTimeout);
                    setIsProjectsOpen(true);
                  }}
                  onMouseLeave={() => {
                    const timeout = setTimeout(() => setIsProjectsOpen(false), 300);
                    setDropdownTimeout(timeout);
                  }}
                >
                  <span>Projects</span>
                  <ChevronDown size={16} className={`transition-transform duration-200 ${isProjectsOpen ? 'rotate-180' : ''}`} />
                </button>

                {isProjectsOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
                    onMouseEnter={() => {
                      if (dropdownTimeout) clearTimeout(dropdownTimeout);
                      setIsProjectsOpen(true);
                    }}
                    onMouseLeave={() => {
                      const timeout = setTimeout(() => setIsProjectsOpen(false), 300);
                      setDropdownTimeout(timeout);
                    }}
                  >
                    {projectItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-3 text-[#183351] hover:text-[#33BDFF] hover:bg-blue-50 transition-colors duration-200"
                        onClick={() => setIsProjectsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/login" className="font-medium text-[#183351] hover:text-[#33BDFF] transition-colors duration-200">
                Login
              </Link>
              <Link to="/get-quote">
                <Button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-6 py-2 rounded-full">
                  Get Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-3 px-4 font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? "text-[#33BDFF] bg-blue-50"
                      : "text-[#183351] hover:text-[#33BDFF] hover:bg-gray-50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Projects Section */}
              <div className="px-4">
                <div className="py-3 font-medium text-[#183351] border-b border-gray-200">
                  Projects
                </div>
                {projectItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block py-2 pl-4 text-[#183351] hover:text-[#33BDFF] hover:bg-gray-50 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <Link
                to="/login"
                className="block py-3 px-4 font-medium text-[#183351] hover:text-[#33BDFF] hover:bg-gray-50 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>

              <div className="px-4 pt-4">
                <Link to="/get-quote" className="block">
                  <Button className="w-full bg-[#33BDFF] hover:bg-[#105399] text-white py-2 rounded-full">
                    Get Quote
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
