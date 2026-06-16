import { ArrowRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send, Youtube } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { useLanguage } from "@/lib/language";

const currentYear = new Date().getFullYear();
const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

const copy = {
  en: {
    briefTitle: "Get a production brief template",
    briefBody: "Send your email and we will share a simple brief format for planning company visuals.",
    send: "Send",
    brandBody: "A production company for photography, video, campaign content, and public-facing brand visuals.",
    navTitle: "Navigation",
    nav: ["Home", "Company", "Services", "Work"],
    servicesTitle: "Services",
    services: ["Commercial Photography", "Video Production", "Social Media Content", "Event Coverage", "Creative Direction", "Brand Content Packages"],
    contact: "Contact",
    email: "Email",
    whatsapp: "WhatsApp",
    whatsappText: "Message the production team",
    coverage: "Coverage",
    coverageText: "Middle East, Turkey, and remote delivery",
    copyright: "All rights reserved.",
    tagline: "Photography, video production, and brand content systems.",
    start: "Start a Project",
  },
  ar: {
    briefTitle: "احصل على نموذج brief للإنتاج",
    briefBody: "أرسل بريدك وسنشارك معك نموذجًا بسيطًا لتخطيط صور وفيديوهات الشركة.",
    send: "إرسال",
    brandBody: "شركة إنتاج للتصوير والفيديو ومحتوى الحملات والمرئيات العامة للعلامات.",
    navTitle: "التنقل",
    nav: ["الرئيسية", "الشركة", "الخدمات", "الأعمال"],
    servicesTitle: "الخدمات",
    services: ["تصوير تجاري", "إنتاج فيديو", "محتوى سوشيال", "تغطية فعاليات", "إدارة إبداعية", "باقات محتوى للعلامة"],
    contact: "تواصل",
    email: "البريد",
    whatsapp: "واتساب",
    whatsappText: "راسل فريق الإنتاج",
    coverage: "التغطية",
    coverageText: "الشرق الأوسط وتركيا والتسليم عن بعد",
    copyright: "جميع الحقوق محفوظة.",
    tagline: "تصوير، إنتاج فيديو، وأنظمة محتوى للعلامات.",
    start: "ابدأ مشروعك",
  },
};

export default function Footer() {
  const { language } = useLanguage();
  const t = copy[language];
  const quickLinks = ["#home", "#about", "#services", "#portfolio"];

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="bg-background/10 border border-background/15 rounded-lg p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 items-center">
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold mb-3">{t.briefTitle}</h3>
            <p className="text-background/70">{t.briefBody}</p>
            <div className="flex gap-2 mt-6">
              <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-3 bg-background text-foreground border border-background/20 rounded-lg focus:outline-none focus:border-secondary transition-colors placeholder-foreground/45" />
              <button className="px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-all duration-300 flex items-center gap-2">
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">{t.send}</span>
              </button>
            </div>
          </div>
          <img
            src="/assets/production-meeting.svg"
            alt="Production planning table"
            className="h-56 w-full rounded-lg object-cover"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-16">
          <div className="space-y-6">
            <div className="text-background">
              <BrandLogo />
            </div>
            <p className="text-sm text-background/70 leading-relaxed">{t.brandBody}</p>
            <div className="flex gap-2">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a key={link.label} href={link.href} className="group p-2 bg-background/10 border border-background/15 rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-all duration-300" title={link.label}>
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-background/60 uppercase tracking-wider mb-6">{t.navTitle}</p>
            <ul className="space-y-3">
              {t.nav.map((link, i) => (
                <li key={link}>
                  <a href={quickLinks[i]} className="text-sm text-background/70 hover:text-secondary transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-background/60 uppercase tracking-wider mb-6">{t.servicesTitle}</p>
            <ul className="space-y-3">
              {t.services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-background/70 hover:text-secondary transition-colors duration-300">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-background/60 uppercase tracking-wider mb-6">{t.contact}</p>
            <div className="space-y-4">
              <a href="mailto:hello@publicstudio.co" className="group flex items-start gap-3 text-sm text-background/70 hover:text-secondary transition-colors duration-300">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div><p className="font-medium text-background/85">{t.email}</p><p className="text-xs">hello@publicstudio.co</p></div>
              </a>
              <a href="https://wa.me/your-number" className="group flex items-start gap-3 text-sm text-background/70 hover:text-secondary transition-colors duration-300">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div><p className="font-medium text-background/85">{t.whatsapp}</p><p className="text-xs">{t.whatsappText}</p></div>
              </a>
              <div className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div><p className="font-medium text-background/85">{t.coverage}</p><p className="text-xs">{t.coverageText}</p></div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/15 my-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-xs text-background/60">Copyright {currentYear} <span className="font-semibold text-secondary">Public Studio</span>. {t.copyright}</p>
            <p className="text-xs text-background/50 mt-1">{t.tagline}</p>
          </div>
          <a href="https://wa.me/your-number" className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-all duration-300 whitespace-nowrap group">
            {t.start}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
          </a>
        </div>
      </div>
    </footer>
  );
}
