import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import ContactForm from "@/components/sections/ContactForm";

export default function Contact() {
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
              backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=600&fit=crop)',
            }}
          ></div>
          <div className="relative max-w-7xl mx-auto px-4 text-center text-white z-10">
            <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Ready to start your next engineering project? Get in touch with
              our team of experts today.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <ContactForm />

        {/* Map Section Placeholder */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                Find Us
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                Visit our office or reach out through any of our communication
                channels.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Map Placeholder */}
             <div className="h-96 bg-gradient-to-br from-[#105399] to-[#33BDFF] flex items-center justify-center">
  <div className="w-full h-full rounded-2xl overflow-hidden">
    <iframe
      title="Rohtak Location Map"
      src="https://www.google.com/maps?q=Sec-4,+Extension+Rohtak+124001,+Haryana&output=embed"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</div>

              {/* Office Information */}
              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Office Hours
                    </h4>
                    <p className="text-[#757F95] text-sm">
                      Monday - Friday: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-[#757F95] text-sm">
                      Saturday: 9:00 AM - 2:00 PM
                    </p>
                    <p className="text-[#757F95] text-sm">Sunday: Closed</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Emergency Support
                    </h4>
                    <p className="text-[#757F95] text-sm">
                      24/7 Emergency Line:
                    </p>
                    <p className="text-[#33BDFF] font-semibold">
                      +91 7419193002
                    </p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Regional Offices
                    </h4>
                    <p className="text-[#757F95] text-sm">Sec-4, Extension Rohtak 124001, Haryana

</p>
                    {/* <p className="text-[#757F95] text-sm">Pune • Chennai</p> */}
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
