import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Target, Award, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header */}
        <section className="relative bg-gradient-to-r from-[#105399] to-[#33BDFF] py-20">
          <div className="absolute inset-0 bg-black/30"></div>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=600&fit=crop)',
            }}
          ></div>
          <div className="relative max-w-7xl mx-auto px-4 text-center text-white z-10">
            <h1 className="text-5xl font-bold mb-6">
              About JMD Infinity Links
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover our commitment to harnessing solar power and creating
              sustainable energy solutions for a brighter future.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-[#183351] mb-6">
                  Our Solar Journey
                </h2>
                <p className="text-lg text-[#757F95] mb-6 leading-relaxed">
                  JMD Infinity Links is a forward-thinking solar energy company
                  specializing in Engineering, Procurement, and Construction
                  (EPC) services. With a mission to harness the power of the sun
                  and turn it into sustainable energy solutions, we design and
                  execute custom solar power projects for residential,
                  commercial, and industrial clients.
                </p>
                <p className="text-lg text-[#757F95] mb-8 leading-relaxed">
                  Driven by innovation and technical excellence, we leverage
                  cutting-edge solar technology to maximize energy efficiency
                  and returns on investment. Whether it's rooftop systems,
                  ground-mounted arrays, or off-grid solutions, every project is
                  tailored to meet the client's energy needs and budget.
                </p>
                <Button className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full">
                  View Our Timeline
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </div>
              <div className="bg-gradient-to-br from-[#105399] to-[#33BDFF] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Company Overview</h3>
                <div className="space-y-4">
                  <div className="border-b border-white/20 pb-4">
                    <span className="text-sm opacity-80">Specialization</span>
                    <div className="text-xl font-semibold">
                      Solar EPC Services
                    </div>
                  </div>
                  <div className="border-b border-white/20 pb-4">
                    <span className="text-sm opacity-80">Headquarters</span>
                    <div className="text-xl font-semibold">Rohtak, Haryana</div>
                  </div>
                  <div className="border-b border-white/20 pb-4">
                    <span className="text-sm opacity-80">Projects</span>
                    <div className="text-xl font-semibold">
                      500+ kWp Installed
                    </div>
                  </div>
                  <div>
                    <span className="text-sm opacity-80">Service Areas</span>
                    <div className="text-xl font-semibold">Multiple States</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                Our Core Values
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                The principles that guide our work and define our commitment to
                excellence.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-[#33BDFF] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-[#183351] mb-4">
                  Our Mission
                </h3>
                <p className="text-[#757F95] leading-relaxed">
                  To deliver innovative engineering solutions that transform
                  industries and create sustainable value for our clients and
                  communities.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-[#105399] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-[#183351] mb-4">
                  Our Vision
                </h3>
                <p className="text-[#757F95] leading-relaxed">
                  To be the global leader in engineering excellence, pioneering
                  solutions that shape the future of industries worldwide.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-[#33BDFF] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-[#183351] mb-4">
                  Our Values
                </h3>
                <p className="text-[#757F95] leading-relaxed">
                  Integrity, innovation, excellence, and sustainability drive
                  everything we do, ensuring quality outcomes for all
                  stakeholders.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section Placeholder */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-[#183351] mb-6">
              Our Leadership Team
            </h2>
            <p className="text-lg text-[#757F95] mb-12 max-w-3xl mx-auto">
              Meet the experienced professionals who lead our organization with
              vision and expertise.
            </p>

            <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
              <Users size={48} className="mx-auto mb-6 opacity-80" />
              <h3 className="text-2xl font-bold mb-4">
                Leadership Team Profiles
              </h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Detailed leadership team information and profiles will be
                available soon. Our executives bring decades of industry
                experience and vision to drive our mission forward.
              </p>
              <Button className="bg-white text-[#105399] hover:bg-gray-100">
                View Full Team
              </Button>
            </div>
          </div>
        </section>
      </main>

      <FloatingContact />
      <Footer />
    </div>
  );
}
