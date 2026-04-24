import { Hero } from "@/components/landing/Hero";
import { WhyRag } from "@/components/landing/WhyRag";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { UseCases } from "@/components/landing/UseCases";
import { Security } from "@/components/landing/Security";
import { Testimonials } from "@/components/landing/Testimonials";
import { CtaFooter, Footer } from "@/components/landing/CtaFooter";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <WhyRag />
      <HowItWorks />
      <UseCases />
      <Security />
      <Testimonials />
      <CtaFooter />
      <Footer />
    </main>
  );
};

export default Index;
