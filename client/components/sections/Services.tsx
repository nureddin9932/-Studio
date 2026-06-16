import { ArrowRight, Camera, Film, Lightbulb, Share2, Smartphone, Users, Video, Zap } from "lucide-react";
import { useLanguage } from "@/lib/language";

const images = [
  "/assets/portfolio/retail-launch.jpg",
  "/assets/portfolio/awareness-video.jpg",
  "/assets/portfolio/awareness-video.jpg",
  "/assets/sections/hero-production.jpg",
  "/assets/portfolio/event-coverage.jpg",
  "/assets/sections/services-package.jpg",
  "/assets/sections/why-public-studio.jpg",
  "/assets/portfolio/corporate-identity.jpg",
];

const icons = [Camera, Video, Film, Smartphone, Users, Zap, Lightbulb, Share2];

const copy = {
  en: {
    title: "Company Services",
    intro: "Practical production services for brands that need professional content without managing separate freelancers for every step.",
    request: "Request Scope",
    fullTitle: "Need a full campaign?",
    fullBody: "We can combine strategy, production, editing, and monthly delivery into one company package.",
    package: "Build a Package",
    services: [
      ["Commercial Photography", "Product, food, corporate, and lifestyle photography with consistent brand direction.", "Studio or location"],
      ["Video Production", "Promotional videos, campaign films, interviews, reels, and launch content.", "Concept to final cut"],
      ["Post-Production", "Editing, color grading, sound cleanup, motion graphics, and platform exports.", "Fast delivery workflow"],
      ["Social Media Content", "Monthly content batches for Instagram, TikTok, YouTube Shorts, and paid ads.", "Always-on content"],
      ["Event Coverage", "Public events, conferences, launches, ceremonies, and corporate gatherings.", "Photo and video crews"],
      ["Advertising Creatives", "Campaign visuals, banners, short ads, product hooks, and conversion-focused assets.", "For digital campaigns"],
      ["Creative Direction", "Visual strategy, moodboards, shot lists, campaign planning, and brand content systems.", "Before production"],
      ["Brand Content Packages", "Reusable photo, video, and graphic libraries for websites, stores, ads, and social media.", "Monthly or campaign based"],
    ],
  },
  ar: {
    title: "خدمات الشركة",
    intro: "خدمات إنتاج عملية للعلامات التي تحتاج محتوى احترافي بدون إدارة عدة مستقلين في كل مرحلة.",
    request: "اطلب نطاق العمل",
    fullTitle: "تحتاج حملة كاملة؟",
    fullBody: "نستطيع دمج الاستراتيجية والإنتاج والمونتاج والتسليم الشهري ضمن باقة واحدة للشركة.",
    package: "ابنِ باقة مناسبة",
    services: [
      ["تصوير تجاري", "تصوير منتجات وطعام وشركات ولايف ستايل مع اتجاه بصري ثابت للعلامة.", "استوديو أو موقع"],
      ["إنتاج فيديو", "فيديوهات ترويجية، أفلام حملات، مقابلات، ريلز، ومحتوى إطلاق.", "من الفكرة إلى النسخة النهائية"],
      ["مونتاج وما بعد الإنتاج", "مونتاج، تصحيح ألوان، تنظيف صوت، موشن جرافيك، وتصدير للمنصات.", "آلية تسليم سريعة"],
      ["محتوى السوشيال", "دفعات محتوى شهرية لإنستغرام وتيك توك ويوتيوب شورتس والإعلانات.", "محتوى مستمر"],
      ["تغطية فعاليات", "فعاليات عامة، مؤتمرات، إطلاق منتجات، احتفالات، واجتماعات مؤسسية.", "فرق صور وفيديو"],
      ["تصاميم إعلانية", "مرئيات حملات، بنرات، إعلانات قصيرة، هوكات منتجات، وملفات للتحويل.", "للحملات الرقمية"],
      ["إدارة إبداعية", "استراتيجية بصرية، مودبورد، قوائم لقطات، تخطيط حملات، وأنظمة محتوى.", "قبل الإنتاج"],
      ["باقات محتوى للعلامة", "مكتبات صور وفيديو وجرافيك قابلة لإعادة الاستخدام للمواقع والمتاجر والإعلانات.", "شهري أو حسب الحملة"],
    ],
  },
};

export default function Services() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 animate-slide-up">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-5">{t.title}</h2>
            <p className="text-lg text-foreground/70 max-w-3xl">{t.intro}</p>
          </div>
          <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors">
            {t.request}
            <ArrowRight className="w-4 h-4 ml-2 rtl:rotate-180" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.map((service, i) => {
            const Icon = icons[i];
            return (
              <div key={service[0]} className="group overflow-hidden rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-300 animate-slide-up flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  <img src={images[i]} alt={service[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute left-4 top-4 inline-flex p-2 bg-background/90 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wide text-secondary mb-2">{service[2]}</p>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{service[0]}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed flex-1">{service[1]}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-lg border border-border bg-card p-6 lg:p-8 grid grid-cols-1 md:grid-cols-[1fr_240px] gap-5 items-center">
          <div>
            <h3 className="text-xl font-bold">{t.fullTitle}</h3>
            <p className="text-foreground/70 mt-1">{t.fullBody}</p>
          </div>
          <img
            src="/assets/sections/services-package.jpg"
            alt="Creative campaign meeting"
            className="h-32 w-full rounded-lg object-cover md:order-last"
          />
          <a href="#contact" className="md:col-span-2 inline-flex w-fit items-center justify-center px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-colors">
            {t.package}
          </a>
        </div>
      </div>
    </section>
  );
}
