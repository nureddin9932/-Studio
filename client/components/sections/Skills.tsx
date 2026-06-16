import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/language";

const copy = {
  en: {
    title: "Studio Capabilities",
    intro: "The practical production, editing, and delivery capabilities a company needs for consistent public content.",
    groups: [
      ["Production", ["Commercial Photography", "Video Shooting", "Lighting Design", "Event Coverage", "Studio Direction"]],
      ["Post-Production", ["Editing", "Color Grading", "Retouching", "Motion Graphics", "Sound Cleanup"]],
      ["Brand Content", ["Campaign Concepts", "Shot Lists", "Social Media Assets", "Ad Creatives", "Content Calendars"]],
      ["Delivery", ["Platform Exports", "Asset Libraries", "Review Rounds", "Monthly Packages", "Campaign Reporting"]],
    ],
    standardsTitle: "Production Standards",
    standards: ["Professional camera, lens, audio, and lighting kits", "Pre-production planning before every shoot", "Consistent color and export settings across campaigns", "Organized file delivery for marketing and design teams"],
  },
  ar: {
    title: "قدرات الاستوديو",
    intro: "قدرات إنتاج ومونتاج وتسليم عملية تحتاجها الشركات لمحتوى عام متناسق.",
    groups: [
      ["الإنتاج", ["تصوير تجاري", "تصوير فيديو", "تصميم إضاءة", "تغطية فعاليات", "إدارة استوديو"]],
      ["ما بعد الإنتاج", ["مونتاج", "تصحيح ألوان", "ريتاتش", "موشن جرافيك", "تنظيف صوت"]],
      ["محتوى العلامة", ["أفكار حملات", "قوائم لقطات", "ملفات سوشيال", "إعلانات", "تقويم محتوى"]],
      ["التسليم", ["تصدير للمنصات", "مكتبات ملفات", "جولات مراجعة", "باقات شهرية", "تقارير حملات"]],
    ],
    standardsTitle: "معايير الإنتاج",
    standards: ["معدات كاميرا وعدسات وصوت وإضاءة احترافية", "تخطيط قبل كل يوم تصوير", "ألوان وتصدير ثابت عبر الحملات", "تسليم ملفات منظم لفرق التسويق والتصميم"],
  },
};

export default function Skills() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section className="py-20 lg:py-32 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center mb-16">
          <img
            src="/assets/portfolio/awareness-video.jpg"
            alt="Video editing and production workstation"
            className="h-80 w-full rounded-lg object-cover shadow-xl"
          />
          <div className="animate-slide-up">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">{t.title}</h2>
            <p className="text-lg text-foreground/70 max-w-3xl">{t.intro}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {t.groups.map((category) => (
            <div key={category[0] as string} className="p-6 bg-card rounded-lg border border-border hover:border-primary/30 transition-all duration-300 animate-slide-up">
              <h3 className="text-lg font-semibold mb-4 text-primary">{category[0]}</h3>
              <div className="flex flex-wrap gap-2">
                {(category[1] as string[]).map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-lg border border-border p-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-6">{t.standardsTitle}</h3>
            <ul className="space-y-3 text-foreground/70">
              {t.standards.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src="/assets/sections/production-standards.jpg"
            alt="Professional camera equipment"
            className="h-64 w-full rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
