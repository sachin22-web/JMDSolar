import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Sun, Calculator, FileText, Phone } from "lucide-react";

export default function GetQuote() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [formData, setFormData] = useState({
    // Personal Information
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",

    // Project Details
    projectType: "",
    propertyType: "",
    roofType: "",
    roofArea: "",
    avgElectricityBill: "",
    energyRequirement: "",

    // Additional Details
    timeframe: "",
    budget: "",
    hasSubsidy: "",
    additionalRequirements: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const response = await fetch('/api/send-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setSubmitMessage(result.message);
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          state: "",
          pincode: "",
          projectType: "",
          propertyType: "",
          roofType: "",
          roofArea: "",
          avgElectricityBill: "",
          energyRequirement: "",
          timeframe: "",
          budget: "",
          hasSubsidy: "",
          additionalRequirements: "",
        });
        setTimeout(() => {
          setIsSubmitted(false);
          setSubmitMessage("");
        }, 10000);
      } else {
        setSubmitMessage(result.message || "Failed to submit. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const benefits = [
    "Free Site Survey & Assessment",
    "Customized Solar Solution Design",
    "Competitive Pricing & Financing Options",
    "Government Subsidy Assistance",
    "25-Year Performance Warranty",
    "Professional Installation & Commissioning",
    "Comprehensive AMC Support",
    "Net Metering Setup Assistance",
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-20">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Get Your Free Quote</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Start your solar journey today! Get a personalized quote for your
              solar energy system with expert consultation and competitive
              pricing.
            </p>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                Why Choose Our Solar Solutions?
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                Experience the benefits of working with India's trusted solar
                energy provider with comprehensive solutions and unmatched
                service quality.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {benefits.slice(0, 4).map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm"
                >
                  <CheckCircle
                    className="text-[#33BDFF] flex-shrink-0"
                    size={20}
                  />
                  <span className="text-[#183351] font-medium text-sm">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Form */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form Section */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-[#183351] mb-2">
                      Get Your Personalized Quote
                    </h3>
                    <p className="text-gray-600">
                      Fill out the form below and our experts will contact you within 24 hours
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-[#183351] mb-4 flex items-center">
                        <FileText className="mr-2" size={20} />
                        Personal Information
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Full Name *
                          </label>
                          <Input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className="focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Email Address *
                          </label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Phone Number *
                          </label>
                          <Input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            required
                            className="focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            City *
                          </label>
                          <Input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="Enter your city"
                            required
                            className="focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Complete Address *
                          </label>
                          <Input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your complete address"
                            required
                            className="focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-[#183351] mb-4 flex items-center">
                        <Calculator className="mr-2" size={20} />
                        Project Details
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Project Type *
                          </label>
                          <select
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          >
                            <option value="">Select project type</option>
                            <option value="solar-street-light">Solar Street Light</option>
                            <option value="cctv-installation">CCTV Installation</option>
                            <option value="power-project">Power Project</option>
                            <option value="road-construction">Road Construction</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Property Type
                          </label>
                          <select
                            name="propertyType"
                            value={formData.propertyType}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          >
                            <option value="">Select property type</option>
                            <option value="residential">Residential</option>
                            <option value="commercial">Commercial</option>
                            <option value="industrial">Industrial</option>
                            <option value="government">Government</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Expected Timeline
                          </label>
                          <select
                            name="timeframe"
                            value={formData.timeframe}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          >
                            <option value="">Select timeframe</option>
                            <option value="immediate">Immediate (1-2 weeks)</option>
                            <option value="1-month">Within 1 month</option>
                            <option value="3-months">Within 3 months</option>
                            <option value="6-months">Within 6 months</option>
                            <option value="planning">Just planning</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Budget Range
                          </label>
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                          >
                            <option value="">Select budget range</option>
                            <option value="under-1-lakh">Under ₹1 Lakh</option>
                            <option value="1-5-lakh">₹1-5 Lakh</option>
                            <option value="5-10-lakh">₹5-10 Lakh</option>
                            <option value="10-25-lakh">₹10-25 Lakh</option>
                            <option value="above-25-lakh">Above ₹25 Lakh</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Requirements */}
                    <div className="bg-green-50 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-[#183351] mb-4 flex items-center">
                        <Sun className="mr-2" size={20} />
                        Additional Requirements
                      </h4>
                      <div>
                        <label className="block text-sm font-medium text-[#183351] mb-2">
                          Special Requirements or Questions
                        </label>
                        <Textarea
                          name="additionalRequirements"
                          value={formData.additionalRequirements}
                          onChange={handleChange}
                          placeholder="Please describe any specific requirements, questions, or additional details..."
                          rows={4}
                          className="focus:border-[#33BDFF] focus:ring-[#33BDFF]"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="text-center pt-6">
                      <Button
                        type="submit"
                        className="bg-[#33BDFF] hover:bg-[#105399] text-white px-12 py-3 text-lg"
                        disabled={isSubmitting || isSubmitted}
                      >
                        {isSubmitting
                          ? "Submitting..."
                          : isSubmitted
                          ? "Quote Submitted!"
                          : "Get My Free Quote"}
                      </Button>
                    </div>

                    {/* Success/Error Message */}
                    {submitMessage && (
                      <div className={`mt-4 p-4 rounded-lg ${
                        isSubmitted 
                          ? 'bg-green-50 border border-green-200 text-green-800' 
                          : 'bg-red-50 border border-red-200 text-red-800'
                      }`}>
                        <div className="flex items-center">
                          {isSubmitted && <CheckCircle className="mr-2" size={16} />}
                          <span className="font-medium">{submitMessage}</span>
                        </div>
                        {isSubmitted && (
                          <p className="mt-2 text-sm text-green-600">
                            Request ID: JMD-{Date.now()}<br/>
                            Our team will contact you within 24 hours.
                          </p>
                        )}
                      </div>
                    )}
                  </form>
                </div>
              </div>

              {/* Info Section */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold text-[#183351] mb-6">
                    Why Choose JMD Infinity Links?
                  </h3>
                  <div className="space-y-6">
                    {benefits.slice(4).map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle
                          className="text-[#33BDFF] flex-shrink-0 mt-0.5"
                          size={18}
                        />
                        <span className="text-[#183351] text-sm leading-relaxed">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-xl text-white">
                    <h4 className="font-bold text-lg mb-2">Need Immediate Help?</h4>
                    <p className="text-blue-100 text-sm mb-4">
                      Speak directly with our solar experts for instant guidance.
                    </p>
                    <div className="flex items-center space-x-2 text-white">
                      <Phone size={18} />
                      <span className="font-semibold">+91 7419193002</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FloatingContact />
      <Footer />
    </div>
  );
}
