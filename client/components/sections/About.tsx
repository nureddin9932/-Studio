import { Award, Briefcase, Camera, Globe, Layers, Users } from "lucide-react";
import { useLanguage } from "@/lib/language";

const copy = {
  en: {
    title: "Company Profile",
    intro: "Public Studio is a creative production company for brands that need professional visuals at a reliable business standard.",
    badge: "Company, not solo freelancer",
    heading: "A coordinated studio for public-facing brands",
    p1: "We plan and produce content as a team, so every project has clear direction, consistent visual standards, and a delivery workflow that works for real businesses.",
    p2: "From product launches and restaurant visuals to corporate campaigns and event coverage, our work is designed to help brands show up professionally across websites, ads, social media, and print.",
    tags: ["Creative Direction", "Production Teams", "Commercial Photography", "Video Campaigns", "Social Content", "Brand Systems"],
    workTitle: "How We Work",
    highlights: [
      ["Team-Led", "Creative direction, production, editing, and delivery"],
      ["180+", "Commercial and public-facing projects completed"],
      ["1000+", "Photo, video, and social assets delivered"],
      ["Regional", "Serving Middle East, Turkey, and remote clients"],
    ],
    process: [
      ["Brand Brief", "We define audience, channels, visual direction, locations, and deliverables before production starts."],
      ["Production Plan", "The team prepares shot lists, schedules, equipment, styling notes, and campaign priorities."],
      ["Shoot & Capture", "Photography and video crews execute with consistent lighting, composition, and brand control."],
      ["Edit & Deliver", "Post-production, color grading, exports, and platform-ready files are delivered in organized batches."],
    ],
  },
  ar: {
    title: "ملف الشركة",
    intro: "Public Studio شركة إنتاج إبداعي للعلامات التي تحتاج صور وفيديوهات بمستوى تجاري موثوق.",
    badge: "شركة وفريق، وليس شخصًا واحدًا",
    heading: "استوديو منظم للعلامات التي تظهر أمام الجمهور",
    p1: "نخطط وننتج المحتوى كفريق، لذلك يحصل كل مشروع على اتجاه واضح، جودة بصرية ثابتة، وآلية تسليم تناسب الشركات.",
    p2: "من إطلاق المنتجات وتصوير المطاعم إلى الحملات المؤسسية وتغطية الفعاليات، نصمم المحتوى ليظهر احترافيًا في المواقع والإعلانات والسوشيال والطباعة.",
    tags: ["إدارة إبداعية", "فرق إنتاج", "تصوير تجاري", "حملات فيديو", "محتوى اجتماعي", "أنظمة بصرية"],
    workTitle: "طريقة العمل",
    highlights: [
      ["فريق متكامل", "إدارة إبداعية، إنتاج، مونتاج، وتسليم"],
      ["180+", "مشروع تجاري وعام تم إنجازه"],
      ["1000+", "صورة وفيديو وملف سوشيال تم تسليمها"],
      ["إقليمي", "خدمة الشرق الأوسط وتركيا والعملاء عن بعد"],
    ],
    process: [
      ["تحديد brief", "نحدد الجمهور والقنوات والاتجاه البصري والمواقع والمخرجات قبل بدء الإنتاج."],
      ["خطة الإنتاج", "نجهز قوائم اللقطات والجدول والمعدات وملاحظات التنسيق وأولويات الحملة."],
      ["التصوير والتنفيذ", "ينفذ فريق الصور والفيديو العمل بإضاءة وتكوين وهوية ثابتة."],
      ["المونتاج والتسليم", "ننجز المونتاج وتصحيح الألوان والتصدير وتسليم الملفات مرتبة وجاهزة للمنصات."],
    ],
  },
};

const icons = [Users, Briefcase, Camera, Globe];

export default function About() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section id="about" className="py-20 lg:py-32 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">{t.title}</h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">{t.intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          <div className="relative animate-slide-in-left">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/assets/sections/company-profile-1.jpg"
                alt="Creative team reviewing production work"
                className="h-80 w-full object-cover rounded-lg shadow-xl"
              />
              <img
                src="/assets/sections/company-profile-2.jpg"
                alt="Studio workspace"
                className="mt-10 h-80 w-full object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>

          <div className="space-y-6 animate-slide-up">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-secondary/15 px-4 py-2 text-sm font-semibold text-foreground mb-4">
                <Layers className="w-4 h-4 text-secondary" />
                {t.badge}
              </div>
              <h3 className="text-3xl font-bold mb-4">{t.heading}</h3>
              <p className="text-foreground/70 leading-relaxed mb-4">{t.p1}</p>
              <p className="text-foreground/70 leading-relaxed">{t.p2}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              {t.tags.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {t.highlights.map((item, i) => {
            const Icon = icons[i];
            return (
              <div key={item[0]} className="p-6 bg-card rounded-lg border border-border hover:border-primary/30 transition-all duration-300 text-center group animate-slide-up">
                <Icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-semibold text-primary mb-1">{item[0]}</p>
                <p className="text-xs text-foreground/70">{item[1]}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-card rounded-lg border border-border p-8 lg:p-12">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-7 h-7 text-primary" />
            <h3 className="text-2xl font-bold">{t.workTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.process.map((item, index) => (
              <div key={item[0]} className="flex gap-5 rounded-lg border border-border p-5">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">{item[0]}</h4>
                  <p className="text-foreground/70">{item[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
