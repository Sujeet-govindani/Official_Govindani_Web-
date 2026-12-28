import { lazy, Suspense } from "react";
import Header from "@/components/HomePage/Header";
import HeroSection from "@/components/HomePage/HeroSection";

// Everything below the hero is code-split. The initial JS bundle is then just
// the app shell + Header + HeroSection — which is what gates first paint and
// LCP on mobile. These still prerender into the HTML (prerender.mjs waits for
// networkidle0, so the lazy chunks resolve before capture, keeping SEO intact)
// and hydrate as separate chunks after the hero, instead of bloating one 383 KB
// bundle that the phone must parse before anything becomes interactive.
const SupremeWork = lazy(() => import("@/components/HomePage/SupremeWork"));
const GiveSetuLive = lazy(() => import("@/components/HomePage/GiveSetuLive"));
const CredibilityBanners = lazy(() => import("@/components/HomePage/CredibilityBanners"));
const VideoSection = lazy(() => import("@/components/HomePage/Section2Video"));
const ServicesSection = lazy(() => import("@/components/HomePage/ServicesSection"));
const ClientTestimonialSection = lazy(() => import("@/components/HomePage/Testimonialssection"));
const GoogleReviews = lazy(() => import("@/components/HomePage/GoogleReviews"));
const AboutUsSection = lazy(() => import("@/components/HomePage/AboutUsSection"));
const TextServicesSection = lazy(() => import("@/components/HomePage/TextServicesSection"));
const FunkyHinglishSection = lazy(() => import("@/components/HomePage/WhatsappInteraktSection"));
const PortfolioSection = lazy(() => import("@/components/HomePage/PortfolioSection"));
const PortfolioShowcase = lazy(() => import("@/components/HomePage/Portfolioshowcase"));

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        {/* content-visibility:auto (cv-defer) lets the browser skip layout &
            paint for each below-the-fold section until it's scrolled near — the
            single biggest cut to the mobile Style & Layout / Rendering cost on
            this long, animation-heavy page. */}
        {/* content-visibility:auto reserves contain-intrinsic-size until a section is
            scrolled near. A blanket 800px was wildly off (real heights 530–2840px),
            so each section jumped when revealed — the main cause of the field CLS
            (desktop CrUX was SLOW at 0.80 while lab read 0.002, because Lighthouse
            never scrolls). Each reserve below is that section's measured height; the
            `auto` keyword still lets the browser store the exact size after first paint. */}
        <Suspense fallback={null}>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 980px' }}><SupremeWork /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 760px' }}><GiveSetuLive /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 560px' }}><CredibilityBanners /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 640px' }}><VideoSection /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 2840px' }}><ServicesSection /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 560px' }}><ClientTestimonialSection /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 1050px' }}><GoogleReviews /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 1280px' }}><AboutUsSection /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 840px' }}><TextServicesSection /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 540px' }}><FunkyHinglishSection /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 1800px' }}><PortfolioSection /></div>
          <div className="cv-defer" style={{ containIntrinsicSize: 'auto 1920px' }}><PortfolioShowcase /></div>
        </Suspense>
      </main>
    </div>
  );
};

export default Index;
