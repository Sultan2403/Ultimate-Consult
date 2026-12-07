import { lazy, Suspense } from "react";
import { MotionConfig } from "motion/react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./Components/ProtectedRoute";
import Footer from "./Components/Footer/footer";
import Header from "./Components/Header/header";
import About_Sec from "./Components/Sections/About/about";
import Contact_Us from "./Components/Sections/Contact/contact";
import HeroSec from "./Components/Sections/Hero/HeroSection";
import Problems_Sec from "./Components/Sections/Problems/problems";
import Process_Sec from "./Components/Sections/Process/process";
import Services_Sec from "./Components/Sections/Services/services";
import ThemeProvider from "./Contexts/ThemeProvider";
import ErrorBoundary from "./Components/System/ErrorBoundary";
import Spinner from "./Components/UI/Spinner";

// Admin pages load on demand so public visitors never download them.
const AdminLoginPage = lazy(() => import("./Pages/AdminLoginPage"));
const AdminConsultationsPage = lazy(() => import("./Pages/AdminConsultationsPage"));
const AdminConsultationDetailsPage = lazy(() => import("./Pages/AdminConsultationDetailsPage"));
const NotFoundPage = lazy(() => import("./Pages/NotFoundPage"));

function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-ui bg-uc-primary px-4 py-2 font-semibold text-uc-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <HeroSec />
        <Problems_Sec />
        <Services_Sec />
        <Process_Sec />
        <About_Sec />
        <Contact_Us />
      </main>
      <Footer />
    </>
  );
}

// Route-level boundary: a crash on one page is cleared by navigating to another.
function RouteBoundary({ children }) {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <ThemeProvider>
      {/* reducedMotion="user": people who ask for less motion still get fades, but nothing moves or scales. */}
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <RouteBoundary>
            <Suspense
              fallback={
                <div className="grid min-h-screen place-items-center bg-uc-background">
                  <Spinner />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route
                  path="/admin/consultations"
                  element={
                    <ProtectedRoute>
                      <AdminConsultationsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/consultations/:consultationId"
                  element={
                    <ProtectedRoute>
                      <AdminConsultationDetailsPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </RouteBoundary>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
