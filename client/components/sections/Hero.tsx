import { ArrowRight, Camera, MessageCircle, PlayCircle } from "lucide-react";
import { useLanguage } from "@/lib/language";

const text = {
  en: {
    eyebrow: "Public creative production company",
    title: "Visual content built for",
    titleAccent: "brands, teams, and public campaigns.",
    subtitle: "Photography, video production, campaign content, and brand visuals from one coordinated studio.",
    body: "Public Studio helps businesses, organizations, restaurants, retailers, and events look consistent, credible, and ready for every platform.",
    primary: "Start a Project",
    secondary: "View Company Work",
    stats: ["Assets Delivered", "Client Projects", "Production Units"],
    badge: "Campaign planning, shooting, editing, delivery",
    model: "Production model",
    modelValue: "Team based",
    delivery: "Delivery style",
    deliveryValue: "Multi-platform",
  },
  ar: {
    eyebrow: "شركة إنتاج محتوى إبداعي عامة",
    title: "محتوى بصري مصمم من أجل",
    titleAccent: "الشركات والفرق والحملات العامة.",
    subtitle: "تصوير فوتوغرافي، إنتاج فيديو، محتوى حملات، وهوية بصرية من استوديو واحد منظم.",
    body: "تساعد Public Studio الشركات والمطاعم والمتاجر والفعاليات على الظهور بشكل موثوق ومتناسق وجاهز لكل منصة.",
    primary: "ابدأ مشروعك",
    secondary: "شاهد أعمال الشركة",
    stats: ["ملفات تم تسليمها", "مشاريع عملاء", "وحدات إنتاج"],
    badge: "تخطيط، تصوير، مونتاج، وتسليم",
    model: "نموذج الإنتاج",
    modelValue: "عمل جماعي",
    delivery: "طريقة التسليم",
    deliveryValue: "لكل المنصات",
  },
};

export default function Hero() {
  const { language } = useLanguage();
  const t = text[language];

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20 bg-background">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,hsl(var(--background))_0%,hsl(var(--background))_45%,hsl(var(--primary)/0.08)_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-8 animate-slide-up">
            <div>
              <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
                <Camera className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-primary">{t.eyebrow}</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-balance">
                {t.title}
                <span className="block text-primary">{t.titleAccent}</span>
              </h1>
            </div>

            <div className="space-y-4 max-w-2xl">
              <p className="text-xl lg:text-2xl font-semibold text-foreground/90">{t.subtitle}</p>
              <p className="text-lg text-foreground/70 leading-relaxed">{t.body}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                {t.primary}
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 bg-card hover:bg-muted text-foreground font-semibold rounded-lg border border-border transition-all duration-300"
              >
                {t.secondary}
                <ArrowRight className="w-5 h-5 ml-2 rtl:rotate-180" />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-border">
              {[
                ["1K+", t.stats[0]],
                ["180+", t.stats[1]],
                ["6", t.stats[2]],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="text-3xl font-bold text-primary">{value}</div>
                  <p className="text-sm text-foreground/70">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-slide-in-left">
            <div className="grid gap-4">
              <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
                <img
                  src="/assets/sections/hero-production.jpg"
                  alt="Creative production team planning a campaign"
                  className="h-[420px] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
                  <div className="inline-flex items-center gap-2 rounded-lg bg-background/90 px-4 py-3 text-sm font-semibold text-foreground">
                    <PlayCircle className="w-5 h-5 text-primary" />
                    {t.badge}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-border bg-card p-5">
                  <p className="text-sm text-muted-foreground">{t.model}</p>
                  <p className="mt-1 font-bold">{t.modelValue}</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-5">
                  <p className="text-sm text-muted-foreground">{t.delivery}</p>
                  <p className="mt-1 font-bold">{t.deliveryValue}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
