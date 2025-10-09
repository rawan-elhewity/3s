import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Clock,
  Shield
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "الرئيسية", href: "/" },
    { name: "عن الشركة", href: "/about" },
    { name: "الخدمات", href: "/services" },
    { name: "المشاريع", href: "/projects" },
  ];

  const services = [
    { name: "تقييم السلامة الهندسية", href: "/services/safety-assessment" },
    { name: "استشارات السلامة", href: "/services/safety-consulting" },
    { name: "فحص المباني", href: "/services/building-inspection" },
    { name: "التدريب والتطوير", href: "/services/training" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-50 to-white border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="bg-hero w-12 h-12 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">3S</span>
              </div>
              <div>
                <span className="text-xl font-bold text-primary">شركة 3S</span>
                <p className="text-sm text-muted-foreground">للسلامة الهندسية</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              نحن شركة رائدة في مجال السلامة الهندسية، نقدم حلولاً شاملة ومبتكرة لضمان سلامة المشاريع الهندسية والإنشائية.
            </p>
            <div className="flex items-center space-x-4 rtl:space-x-reverse">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-foreground">الروابط السريعة</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 link-animated"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-foreground">خدماتنا</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-muted-foreground hover:text-primary transition-colors duration-200 link-animated"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-foreground">معلومات الاتصال</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 rtl:space-x-reverse">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-muted-foreground">
                    الرياض، المملكة العربية السعودية
                  </p>
                  <p className="text-sm text-muted-foreground">
                    حي الملز، شارع الأمير محمد بن عبد العزيز
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-muted-foreground" dir="ltr">+966 11 123 4567</p>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-muted-foreground">info@3s-safety.com</p>
              </div>
              <div className="flex items-start space-x-3 rtl:space-x-reverse">
                <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-muted-foreground">ساعات العمل:</p>
                  <p className="text-sm text-muted-foreground">
                    الأحد - الخميس: 8:00 ص - 6:00 م
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 rtl:space-x-reverse text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span className="text-sm">
                © {currentYear} شركة 3S للسلامة الهندسية. جميع الحقوق محفوظة.
              </span>
            </div>
            <div className="flex items-center space-x-6 rtl:space-x-reverse text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-primary transition-colors">
                سياسة الخصوصية
              </Link>
              <Link to="/terms" className="hover:text-primary transition-colors">
                الشروط والأحكام
              </Link>
              <Link to="/admin" className="hover:text-primary transition-colors flex items-center gap-1 text-xs">
                <Settings className="w-3 h-3" />
                الإدارة
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;