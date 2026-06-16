import { Camera, CheckCircle2, Lightbulb, Palette, TrendingUp, Users, Zap } from "lucide-react";
import { useLanguage } from "@/lib/language";

const icons = [Users, Camera, Palette, TrendingUp, Zap, Lightbulb];

const copy = {
  en: {
    title: "Why Public Studio?",
    intro: "A company model gives your brand more consistency, capacity, and accountability than scattered one-off content production.",
    heading: "Built for brands that need public trust",
    body: "Your visuals are often the first proof that your company is real, organized, and worth contacting. We build content systems that make your brand look consistent across ads, social media, websites, catalogs, events, and sales material.",
    listTitle: "What companies get:",
    list: ["A shared visual direction before production starts", "Photo, video, and social assets from one team", "Clear timelines and organized delivery folders", "Content made for ads, websites, social media, and print", "Consistent editing, color grading, and brand presentation", "Scalable monthly or campaign-based packages"],
    reasons: [
      ["Team Structure", "Creative direction, shooting, editing, and delivery are handled by coordinated specialists."],
      ["Production Quality", "Professional cameras, lighting, planning, and controlled visual standards on every project."],
      ["Consistent Brand Look", "Color, composition, captions, exports, and layouts stay aligned across every platform."],
      ["Business-Focused Content", "Assets are designed for awareness, trust, conversion, and long-term brand recognition."],
      ["Reliable Delivery", "Organized production schedules, clear review rounds, and platform-ready final files."],
      ["Strategic Direction", "We help shape the concept before cameras roll, so the final content has a clear purpose."],
    ],
  },
  ar: {
    title: "لماذا Public Studio؟",
    intro: "نموذج الشركة يمنح علامتك تناسقًا وقدرة ومسؤولية أكبر من إنتاج محتوى متفرق.",
    heading: "مبني للعلامات التي تحتاج ثقة عامة",
    body: "صورك وفيديوهاتك غالبًا أول دليل على أن شركتك حقيقية ومنظمة وتستحق التواصل. نبني أنظمة محتوى تجعل العلامة متناسقة في الإعلانات والسوشيال والمواقع والكتالوجات والفعاليات.",
    listTitle: "ماذا تحصل الشركات؟",
    list: ["اتجاه بصري مشترك قبل بدء الإنتاج", "صور وفيديو وسوشيال من فريق واحد", "جداول واضحة ومجلدات تسليم منظمة", "محتوى للإعلانات والمواقع والسوشيال والطباعة", "مونتاج وألوان وهوية ثابتة", "باقات شهرية أو حسب الحملة قابلة للتوسع"],
    reasons: [
      ["هيكل فريق", "الإدارة الإبداعية والتصوير والمونتاج والتسليم تتم عبر مختصين منسقين."],
      ["جودة إنتاج", "كاميرات وإضاءة وتخطيط ومعايير بصرية مضبوطة في كل مشروع."],
      ["شكل علامة ثابت", "الألوان والتكوين والكابشن والتصدير والتصاميم متناسقة في كل منصة."],
      ["محتوى يخدم العمل", "الملفات مصممة للوعي والثقة والتحويل وبناء العلامة."],
      ["تسليم موثوق", "جداول إنتاج منظمة ومراجعات واضحة وملفات جاهزة للنشر."],
      ["توجيه استراتيجي", "نساعد في تشكيل الفكرة قبل التصوير حتى يكون للمحتوى هدف واضح."],
    ],
  },
};

export default function WhyChooseMe() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">{t.title}</h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">{t.intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-8 animate-slide-up">
            <img
              src="/assets/sections/why-public-studio.jpg"
              alt="Production team working together"
              className="h-72 w-full rounded-lg object-cover shadow-xl"
            />
            <div>
              <h3 className="text-3xl font-bold mb-6">{t.heading}</h3>
              <p className="text-foreground/70 leading-relaxed">{t.body}</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold">{t.listTitle}</h4>
              <ul className="space-y-3">
                {t.list.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-slide-in-left">
            {t.reasons.map((reason, i) => {
              const Icon = icons[i];
              return (
                <div key={reason[0]} className="p-6 bg-card rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group">
                  <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2 group-hover:text-primary transition-colors">{reason[0]}</h4>
                  <p className="text-sm text-foreground/70">{reason[1]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
