import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import ProductsServices from "@/components/sections/ProductsServices";
import ContactForm from "@/components/sections/ContactForm";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <Hero />
        <About />
        <Services />
        <ProductsServices />
        {/* <ContactForm /> */}
      </main>

      <FloatingContact />
      <Footer />
    </div>
  );
}
