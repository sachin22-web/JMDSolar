import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X, User, Phone, Mail, MapPin, Briefcase } from "lucide-react";

interface UserDetails {
  name: string;
  email: string;
  phone: string;
  location: string;
  interest: string;
  projectType: string;
  message: string;
}

interface UserDetailsPopupProps {
  onComplete: (userDetails: UserDetails) => void;
}

export default function UserDetailsPopup({ onComplete }: UserDetailsPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<UserDetails>({
    name: "",
    email: "",
    phone: "",
    location: "",
    interest: "",
    projectType: "",
    message: "",
  });

  useEffect(() => {
    // Check if user has already filled the form
    const hasFilledForm = localStorage.getItem("jmd-user-details");
    if (!hasFilledForm) {
      // Show popup after 2 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.interest) {
      alert("Please fill all required fields");
      return;
    }

    // Save to localStorage to prevent showing again
    localStorage.setItem("jmd-user-details", JSON.stringify(formData));
    
    // Send details to parent
    onComplete(formData);
    
    // Close popup
    setIsOpen(false);
  };

  const handleChange = (field: keyof UserDetails, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const interestOptions = [
    "power-project",
    "solar-street-light", 
    "cctv-camera-installation",
    "road-construction"
  ];

  const projectTypeOptions = [
    "Residential",
    "Commercial", 
    "Industrial",
    "Government",
    "Other"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl border-0 p-0 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] text-white p-6 relative">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">
              Welcome to JMD Infinity Links!
            </DialogTitle>
            <p className="text-blue-100 text-center mt-2">
              Tell us about your project to get personalized recommendations
            </p>
          </DialogHeader>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <User size={16} className="text-[#33BDFF]" />
                Full Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Enter your full name"
                className="border-gray-300 focus:border-[#33BDFF]"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Mail size={16} className="text-[#33BDFF]" />
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="Enter your email"
                className="border-gray-300 focus:border-[#33BDFF]"
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Phone size={16} className="text-[#33BDFF]" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="Enter your phone number"
                className="border-gray-300 focus:border-[#33BDFF]"
                required
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <MapPin size={16} className="text-[#33BDFF]" />
                Location
              </Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="City, State"
                className="border-gray-300 focus:border-[#33BDFF]"
              />
            </div>

            {/* Interest */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Briefcase size={16} className="text-[#33BDFF]" />
                Primary Interest *
              </Label>
              <Select value={formData.interest} onValueChange={(value) => handleChange("interest", value)}>
                <SelectTrigger className="border-gray-300 focus:border-[#33BDFF]">
                  <SelectValue placeholder="Select your interest" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="power-project">Power Project</SelectItem>
                  <SelectItem value="solar-street-light">Solar Street Light</SelectItem>
                  <SelectItem value="cctv-camera-installation">CCTV Camera Installation</SelectItem>
                  <SelectItem value="road-construction">Road Construction</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Project Type */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Project Type
              </Label>
              <Select value={formData.projectType} onValueChange={(value) => handleChange("projectType", value)}>
                <SelectTrigger className="border-gray-300 focus:border-[#33BDFF]">
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypeOptions.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                Additional Details
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder="Tell us more about your project requirements..."
                rows={3}
                className="border-gray-300 focus:border-[#33BDFF] resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#105399] to-[#33BDFF] hover:from-[#0d4578] hover:to-[#2aa8e6] text-white py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Get Personalized Recommendations
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-3">
            By submitting this form, you agree to our terms and privacy policy. 
            We'll use this information to provide you with relevant product recommendations.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
