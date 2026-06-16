import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/language";

const copy = {
  en: {
    title: "Locations & Delivery",
    intro: "Public Studio works through regional production bases, on-location crews, and remote delivery systems.",
    main: "Main Base",
    locations: [
      [
        "Production Base",
        "Middle East",
        "Regional Projects",
        "On-location and studio production",
        "+963 XXX XXX XXX",
        "hello@publicstudio.co",
        "GMT+3",
        "/assets/sections/company-profile-2.jpg",
      ],
      [
        "Turkey Desk",
        "Istanbul",
        "Turkey & Europe Coordination",
        "Remote planning and partner production",
        "+90 XXX XXX XXX",
        "turkey@publicstudio.co",
        "GMT+3",
        "/assets/sections/company-profile-1.jpg",
      ],
      [
        "Digital Delivery Hub",
        "Remote",
        "Worldwide",
        "Cloud review and delivery",
        "WhatsApp/Telegram",
        "projects@publicstudio.co",
        "Flexible",
        "/assets/sections/company-numbers.jpg",
      ],
    ],
    bottomTitle: "Built for local shoots and remote teams",
    bottom:
      "We can produce on location, coordinate with regional partners, and deliver review-ready files online for marketing teams, founders, agencies, and organizations.",
    features: [
      "Cloud review links",
      "Multiple timezone support",
      "Location-based production",
      "Remote project management",
      "Bilingual coordination",
      "Organized asset libraries",
    ],
  },
  ar: {
    title: "المواقع والتسليم",
    intro: "تعمل Public Studio عبر قواعد إنتاج إقليمية وفرق تصوير ميدانية وأنظمة تسليم عن بعد.",
    main: "المركز الرئيسي",
    locations: [
      [
        "قاعدة الإنتاج",
        "الشرق الأوسط",
        "مشاريع إقليمية",
        "إنتاج في الموقع أو داخل الاستوديو",
        "+963 XXX XXX XXX",
        "hello@publicstudio.co",
        "GMT+3",
        "/assets/sections/company-profile-2.jpg",
      ],
      [
        "مكتب تركيا",
        "إسطنبول",
        "تنسيق تركيا وأوروبا",
        "تخطيط عن بعد وإنتاج مع شركاء",
        "+90 XXX XXX XXX",
        "turkey@publicstudio.co",
        "GMT+3",
        "/assets/sections/company-profile-1.jpg",
      ],
      [
        "مركز التسليم الرقمي",
        "عن بعد",
        "عالميًا",
        "مراجعة وتسليم عبر السحابة",
        "واتساب/تلغرام",
        "projects@publicstudio.co",
        "مرن",
        "/assets/sections/company-numbers.jpg",
      ],
    ],
    bottomTitle: "مناسب للتصوير المحلي والفرق البعيدة",
    bottom:
      "نستطيع الإنتاج في الموقع، والتنسيق مع شركاء إقليميين، وتسليم ملفات جاهزة للمراجعة عبر الإنترنت لفرق التسويق والمؤسسين والوكالات والمنظمات.",
    features: [
      "روابط مراجعة سحابية",
      "دعم عدة مناطق زمنية",
      "إنتاج حسب الموقع",
      "إدارة مشاريع عن بعد",
      "تنسيق ثنائي اللغة",
      "مكتبات ملفات منظمة",
    ],
  },
};

export default function Offices() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">{t.title}</h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">{t.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {t.locations.map((office, i) => (
            <div
              key={office[0]}
              className={`group overflow-hidden rounded-lg border bg-card transition-all duration-300 animate-slide-up ${
                i === 0 ? "border-primary/30 shadow-lg shadow-primary/10" : "border-border hover:border-primary/30"
              }`}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={office[7]}
                  alt={office[1]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {i === 0 && (
                  <div className="absolute top-4 left-4 inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-semibold">
                    {t.main}
                  </div>
                )}
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-primary mb-1">{office[0]}</p>
                  <h3 className="text-2xl font-bold mb-1">{office[1]}</h3>
                  <p className="text-foreground/70">{office[2]}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{office[3]}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{office[6]}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{office[4]}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <a href={`mailto:${office[5]}`} className="text-sm text-foreground/80 hover:text-primary transition-colors">
                      {office[5]}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-lg border border-border p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-center">
          <div className="space-y-6 animate-slide-up">
            <h3 className="text-2xl lg:text-3xl font-bold">{t.bottomTitle}</h3>
            <p className="text-foreground/70 leading-relaxed">{t.bottom}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <img
            src="/assets/sections/hero-production.jpg"
            alt="Remote production team"
            className="h-72 w-full rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
