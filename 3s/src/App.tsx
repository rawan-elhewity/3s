import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import Calculator from "./pages/Calculator";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminBlog from "./admin/AdminBlog";
import AdminServices from "./admin/AdminServices";
import AdminProjects from "./admin/AdminProjects";
import AdminUsers from "./admin/AdminUsers";
import AdminSettings from "./admin/AdminSettings";
import AdminAnalytics from "./admin/AdminAnalytics";
import AdminContacts from "./admin/AdminContacts";
import AdminConsultations from "./admin/AdminConsultations";
import AdminCalculations from "./admin/AdminCalculations";
import AdminPages from "./admin/AdminPages";
import AdminAppointments from "./admin/AdminAppointments";
import AdminLayout from "./admin/AdminLayout";
import NotFound from "./pages/NotFound";
import ApiTest from "./pages/ApiTest";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <Routes>
          {/* Admin Login Route - بدون layout */}
          <Route path="/admin/login" element={<AdminLogin />} />
          
          {/* Admin Routes - بدون هيدر وفوتر */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="contacts" element={<AdminContacts />} />
            <Route path="consultations" element={<AdminConsultations />} />
            <Route path="calculations" element={<AdminCalculations />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="pages" element={<AdminPages />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="appointments" element={<AdminAppointments />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Public Routes - مع هيدر وفوتر */}
          <Route path="/" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <Index />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/about" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <About />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/services" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <Services />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/services/:serviceId" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <ServiceDetail />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/projects" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <Projects />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/projects/:projectId" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <ProjectDetail />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/calculator" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <Calculator />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/blog" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <Blog />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/blog/:postId" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <BlogPost />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/contact" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <Contact />
              </main>
              <Footer />
            </div>
          } />

          {/* API Test Route */}
          <Route path="/api-test" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <ApiTest />
              </main>
              <Footer />
            </div>
          } />

          {/* Catch-all route */}
          <Route path="*" element={
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main-content" className="flex-1">
                <NotFound />
              </main>
              <Footer />
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
