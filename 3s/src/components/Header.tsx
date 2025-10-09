import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: "الرئيسية", href: "/" },
    { name: "عن الشركة", href: "/about" },
    { name: "الخدمات", href: "/services" },
    { name: "المشاريع", href: "/projects" },
    { name: "المدونة", href: "/blog" },
    { name: "تواصل معنا", href: "/contact" },
  ];

  return (
    <>
      {/* Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
      >
        تخطي إلى المحتوى الرئيسي
      </a>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-border/50 shadow-xl" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group">
            <div className="bg-hero w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 pulse-glow">
              <span className="text-white font-bold text-2xl font-arabic-heading">3S</span>
            </div>
            <div className="hidden md:block">
              <span className="text-2xl font-bold text-primary font-arabic-heading group-hover:text-accent transition-colors duration-300">شركة 3S</span>
              <p className="text-sm text-muted-foreground font-arabic">للسلامة الهندسية المتطورة</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigationItems.map((item, index) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-foreground hover:text-primary transition-all duration-300 font-semibold font-arabic relative group py-2 px-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.name}
                <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-l from-primary to-accent group-hover:w-full transition-all duration-500"></span>
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm" className="btn-outline relative group overflow-hidden">
              <Phone className="w-4 h-4 ms-2 group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-arabic font-semibold">اتصل بنا</span>
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </Button>
            <Button className="btn-hero relative group overflow-hidden">
              <Sparkles className="w-4 h-4 ms-2 group-hover:rotate-180 transition-transform duration-500" />
              <span className="font-arabic font-bold">استشارة مجانية</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-3 rounded-xl hover:bg-muted transition-all duration-300 hover:scale-110"
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 rotate-180 transition-transform duration-300" />
            ) : (
              <Menu className="w-6 h-6 hover:rotate-180 transition-transform duration-300" />
            )}
          </button>
        </div>

        {/* Enhanced Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full right-0 left-0 bg-white/95 backdrop-blur-xl border-b border-border/50 shadow-2xl animate-slide-up">
            <nav className="px-6 py-8 space-y-6">
              {navigationItems.map((item, index) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block py-3 text-foreground hover:text-primary transition-all duration-300 font-semibold font-arabic text-lg relative group animate-fade-in"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.name}
                  <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-l from-primary to-accent group-hover:w-full transition-all duration-500"></span>
                </Link>
              ))}
              <div className="pt-6 space-y-4 border-t border-border/30">
                <Button variant="outline" className="w-full btn-outline">
                  <Phone className="w-4 h-4 ms-2" />
                  <span className="font-arabic font-semibold">اتصل بنا</span>
                </Button>
                <Button className="w-full btn-hero">
                  <MessageCircle className="w-4 h-4 ms-2" />
                  <span className="font-arabic font-bold">استشارة مجانية</span>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
    </>
  );
};

export default Header;