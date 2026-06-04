import AuroraBackground from "@/components/AuroraBackground";
import Navbar          from "@/components/Navbar";
import HeroSection     from "@/components/HeroSection";
import SocialProof     from "@/components/SocialProof";
import HowItWorks      from "@/components/HowItWorks";
import AnalysisShowcase from "@/components/AnalysisShowcase";
import InteractiveDemo from "@/components/InteractiveDemo";
import UploadSection   from "@/components/UploadSection";
import ScoreExplainer  from "@/components/ScoreExplainer";
import WhyPeopleLoveIt from "@/components/WhyPeopleLoveIt";
import PrivacySection  from "@/components/PrivacySection";
import Testimonials    from "@/components/Testimonials";
import FinalCTA        from "@/components/FinalCTA";
import Footer          from "@/components/Footer";
import UploadModal     from "@/components/UploadModal";
import MobileCTA       from "@/components/MobileCTA";

export default function Home() {
  return (
    <>
      {/* Fixed aurora layer — behind everything */}
      <AuroraBackground />

      {/* Fixed nav */}
      <Navbar />

      {/* Page content sits above aurora (z-index 2) */}
      <main style={{ position: "relative", zIndex: 2, minHeight: "100vh", background: "transparent" }}>
        <HeroSection />
        <SocialProof />
        <HowItWorks />
        <AnalysisShowcase />
        <InteractiveDemo />

        {/* ──── Upload & Analyze ──── */}
        <UploadSection />

        <ScoreExplainer />
        <WhyPeopleLoveIt />
        <PrivacySection />
        <Testimonials />
        <FinalCTA />
        <Footer />
      </main>

      {/* Instant Try-It modal — opens from any "Analyze / Free Scan" CTA */}
      <UploadModal />

      {/* Always-visible mobile "Scan My Face" bar */}
      <MobileCTA />
    </>
  );
}
