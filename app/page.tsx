import { AboutSection, TeamSection } from "@/components/about-section"
import FooterSection from "@/components/footer"
import { FAQSection } from "@/components/faq-section"
import HeroSection from "@/components/hero-section"
import { RecruitingSection } from "@/components/recruiting-section"
import { ServicesSection } from "@/components/services-section"
import { StatsSection } from "@/components/stats-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ValuesSection } from "@/components/values-section"
import { WhyUsSection } from "@/components/why-us-section"

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <WhyUsSection />
      <AboutSection />
      <TeamSection />
      <ValuesSection />
      <RecruitingSection />
      <FAQSection />
      <TestimonialsSection />
      <FooterSection />
    </div>
  )
}
