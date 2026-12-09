import { lazy, Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/HeroSection/Hero";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./App.css";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/MoveToTop/ScrollToTop";
import RouteScrollReset from "./Components/MoveToTop/RouteScrollReset";
import {
  Seo,
  organizationSchema,
  websiteSchema,
  serviceSchema,
  faqSchema,
} from "./Lib/seo";
import CookieNotice from "./Components/CookieNotice";
import StickySignupBar from "./Components/StickySignupBar";
import LazyMount from "./Components/LazyMount";
import PageLoader from "./Components/PageLoader";
import NotFound from "./Components/NotFound";
import { faqs } from "./content/faq";
import { usePageVisit } from "./hooks/usePageVisit";
import {
  WaitlistModalProvider,
  useWaitlistModal,
} from "./context/WaitlistModalContext";

const StatsBar = lazy(() => import("./Components/StatsBar"));
const Process = lazy(() => import("./Components/Process/Process"));
const HeroHighlightDemo = lazy(() => import("./Components/hero-highlight-demo"));
const PrioritySec = lazy(() => import("./Components/PrioritySec"));
const DeliveryJourney = lazy(() => import("./Components/DeliveryJourney"));
const GlobeDemo = lazy(() =>
  import("./Components/UI/globe-demo").then((m) => ({ default: m.GlobeDemo }))
);
const BlogSection = lazy(() => import("./Components/BlogSection"));
const TimelineDemo = lazy(() =>
  import("./Components/UI/timeline-demo").then((m) => ({
    default: m.TimelineDemo,
  }))
);
const JoinWaitlistSection = lazy(() => import("./Components/JoinWaitlistSection"));
const FaqSection = lazy(() => import("./Components/FaqSection"));
const ContactCTA = lazy(() => import("./Components/ContactCTA"));
const BlogDetail = lazy(() => import("./Components/BlogDetail"));
const PrivacyPolicy = lazy(() => import("./Components/PrivacyPolicy"));

// Marketing pages — one lazy chunk each so the homepage bundle stays small.
const DeliveryBeninCity = lazy(() => import("./pages/DeliveryBeninCity"));
const SameDayDelivery = lazy(() => import("./pages/SameDayDelivery"));
const IntercityDelivery = lazy(() => import("./pages/IntercityDelivery"));
const BusinessDelivery = lazy(() => import("./pages/BusinessDelivery"));
const Pricing = lazy(() => import("./pages/Pricing"));
const AppPage = lazy(() => import("./pages/AppPage"));
const RideWithRidely = lazy(() => import("./pages/RideWithRidely"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Faq = lazy(() => import("./pages/Faq"));
const HowItWorks = lazy(() => import("./pages/HowItWorks"));
const Terms = lazy(() => import("./pages/Terms"));
const BlogIndex = lazy(() => import("./pages/BlogIndex"));

const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminDesign = lazy(() => import("./pages/admin/_Design"));
const AdminSessionProvider = lazy(() =>
  import("./pages/admin/session").then((m) => ({ default: m.AdminSessionProvider })),
);

function MarketingSiteContent() {
  usePageVisit();
  const { open } = useWaitlistModal();

  return (
    <div className="overflow-clip h-full pt-20" style={{ backgroundColor: "var(--paper)" }}>
      <Navbar />
      <ScrollToTop />
      <RouteScrollReset />
      <StickySignupBar onOpenModal={() => open()} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Seo
                title="Ridely — Package Delivery & Rider Tracking in Nigeria"
                description="Send documents, food and parcels across Port Harcourt, Lagos and Abuja with verified riders and live GPS tracking. Transparent pricing, 30-minute deliveries."
                path="/"
                jsonLd={[
                  organizationSchema(),
                  websiteSchema(),
                  serviceSchema(),
                  faqSchema(faqs),
                ]}
              />
              <Hero />
              <Suspense fallback={null}>
                <StatsBar />
              </Suspense>
              <LazyMount rootMargin="250px">
                <Suspense fallback={null}>
                  <Process />
                  <HeroHighlightDemo />
                  <PrioritySec />
                  <div id="journey" className="scroll-mt-28">
                    <DeliveryJourney />
                  </div>
                </Suspense>
              </LazyMount>
              <LazyMount minHeight="40rem" rootMargin="400px">
                <Suspense fallback={null}>
                  <GlobeDemo />
                </Suspense>
              </LazyMount>
              <LazyMount rootMargin="250px">
                <Suspense fallback={null}>
                  <BlogSection />
                  <TimelineDemo />
                  <JoinWaitlistSection onOpenModal={() => open()} />
                  <FaqSection />
                  <ContactCTA />
                </Suspense>
              </LazyMount>
            </>
          }
        />

        <Route
          path="/delivery-benin-city"
          element={
            <Suspense fallback={<PageLoader />}>
              <DeliveryBeninCity />
            </Suspense>
          }
        />
        <Route
          path="/same-day-delivery"
          element={
            <Suspense fallback={<PageLoader />}>
              <SameDayDelivery />
            </Suspense>
          }
        />
        <Route
          path="/intercity-delivery"
          element={
            <Suspense fallback={<PageLoader />}>
              <IntercityDelivery />
            </Suspense>
          }
        />
        <Route
          path="/business-delivery"
          element={
            <Suspense fallback={<PageLoader />}>
              <BusinessDelivery />
            </Suspense>
          }
        />
        <Route
          path="/pricing"
          element={
            <Suspense fallback={<PageLoader />}>
              <Pricing />
            </Suspense>
          }
        />
        <Route
          path="/app"
          element={
            <Suspense fallback={<PageLoader />}>
              <AppPage />
            </Suspense>
          }
        />
        <Route
          path="/ride-with-ridely"
          element={
            <Suspense fallback={<PageLoader />}>
              <RideWithRidely />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<PageLoader />}>
              <About />
            </Suspense>
          }
        />
        <Route
          path="/contact"
          element={
            <Suspense fallback={<PageLoader />}>
              <Contact />
            </Suspense>
          }
        />
        <Route
          path="/faq"
          element={
            <Suspense fallback={<PageLoader />}>
              <Faq />
            </Suspense>
          }
        />
        <Route
          path="/how-it-works"
          element={
            <Suspense fallback={<PageLoader />}>
              <HowItWorks />
            </Suspense>
          }
        />
        <Route
          path="/terms"
          element={
            <Suspense fallback={<PageLoader />}>
              <Terms />
            </Suspense>
          }
        />
        <Route
          path="/blog"
          element={
            <Suspense fallback={<PageLoader />}>
              <BlogIndex />
            </Suspense>
          }
        />
        <Route
          path="/blog/:id"
          element={
            <Suspense fallback={<PageLoader />}>
              <BlogDetail />
            </Suspense>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <Suspense fallback={<PageLoader />}>
              <PrivacyPolicy />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Rendered outside the router outlet so every page, including the 404,
          ends with the same navigation and legal links. */}
      <Footer />
      <CookieNotice />
    </div>
  );
}

function MarketingSite() {
  return (
    <WaitlistModalProvider>
      <MarketingSiteContent />
    </WaitlistModalProvider>
  );
}

function App() {
  useEffect(() => {
    const initAos = async () => {
      const [{ default: AOS }] = await Promise.all([
        import("aos"),
        import("aos/dist/aos.css"),
      ]);

      AOS.init({
        duration: 700,
        easing: "ease-in-sine",
        delay: 100,
        offset: 100,
      });
    };

    const schedule = () => {
      void initAos();
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(schedule);
    } else {
      setTimeout(schedule, 1);
    }
  }, []);

  return (
    <Routes>
      <Route
        path="/admin/login"
        element={
          <Suspense fallback={<PageLoader />}>
            <AdminSessionProvider>
              <AdminLogin />
            </AdminSessionProvider>
          </Suspense>
        }
      />
      <Route
        path="/admin/_design"
        element={
          <Suspense fallback={<PageLoader />}>
            <AdminDesign />
          </Suspense>
        }
      />
      <Route
        path="/admin"
        element={
          <Suspense fallback={<PageLoader />}>
            <AdminDashboard />
          </Suspense>
        }
      />
      <Route path="/*" element={<MarketingSite />} />
    </Routes>
  );
}

export default App;
