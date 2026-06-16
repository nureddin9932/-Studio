import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/language";

const images = [
  "/assets/portfolio/retail-launch.jpg",
  "/assets/portfolio/restaurant-content.jpg",
  "/assets/portfolio/corporate-identity.jpg",
  "/assets/portfolio/event-coverage.jpg",
  "/assets/portfolio/awareness-video.jpg",
  "/assets/portfolio/real-estate.jpg",
];

const copy = {
  en: {
    title: "Selected Company Work",
    intro: "Examples of public-facing content systems produced for retail, food, corporate, campaign, and event needs.",
    all: "All",
    categories: ["Campaigns", "Food", "Corporate", "Events"],
    items: [
      ["Retail Product Launch", "Campaigns", "Launch visuals, product photography, short ads, and landing-page assets for a retail collection.", ["Product", "Ads", "Social"]],
      ["Restaurant Content System", "Food", "Menu photography, reels, venue imagery, and weekly social content for a hospitality brand.", ["Food", "Reels", "Menu"]],
      ["Corporate Identity Shoot", "Corporate", "Team portraits, workplace visuals, brand story photos, and internal communication assets.", ["Team", "Brand", "Website"]],
      ["Public Event Coverage", "Events", "Multi-camera photo and video coverage for a launch event with same-week highlight delivery.", ["Event", "Highlights", "PR"]],
      ["Awareness Video Series", "Campaigns", "Short-form educational videos edited for social platforms and paid awareness campaigns.", ["Video", "Motion", "Campaign"]],
      ["Real Estate Visual Package", "Corporate", "Property photography, sales assets, and brand presentation content.", ["Property", "Sales", "Brand"]],
    ],
  },
  ar: {
    title: "نماذج من أعمال الشركة",
    intro: "أمثلة على أنظمة محتوى عامة للمتاجر والمطاعم والشركات والحملات والفعاليات.",
    all: "الكل",
    categories: ["حملات", "مطاعم", "شركات", "فعاليات"],
    items: [
      ["إطلاق منتج تجاري", "حملات", "صور إطلاق، تصوير منتجات، إعلانات قصيرة، وملفات صفحة هبوط لمجموعة تجارية.", ["منتج", "إعلانات", "سوشيال"]],
      ["نظام محتوى مطعم", "مطاعم", "تصوير منيو، ريلز، صور المكان، ومحتوى أسبوعي لعلامة ضيافة.", ["طعام", "ريلز", "منيو"]],
      ["تصوير هوية شركة", "شركات", "صور فريق، بيئة عمل، صور قصة العلامة، وملفات تواصل داخلي.", ["فريق", "علامة", "موقع"]],
      ["تغطية فعالية عامة", "فعاليات", "تغطية صور وفيديو متعددة الكاميرات مع تسليم highlights خلال نفس الأسبوع.", ["فعالية", "ملخصات", "علاقات عامة"]],
      ["سلسلة فيديو توعوية", "حملات", "فيديوهات قصيرة تعليمية جاهزة للسوشيال والحملات المدفوعة.", ["فيديو", "موشن", "حملة"]],
      ["باقة مرئية للعقار", "شركات", "تصوير عقارات وملفات بيع ومحتوى عرض للعلامة.", ["عقار", "مبيعات", "علامة"]],
    ],
  },
};

export default function Portfolio() {
  const { language } = useLanguage();
  const t = copy[language];
  const [filter, setFilter] = useState(t.all);
  const categories = [t.all, ...t.categories];
  const normalizedFilter = categories.includes(filter) ? filter : t.all;
  const filtered = normalizedFilter === t.all ? t.items : t.items.filter((item) => item[1] === normalizedFilter);

  return (
    <section id="portfolio" className="py-20 lg:py-32 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">{t.title}</h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">{t.intro}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-5 py-2 rounded-lg font-medium transition-all duration-300 ${
                normalizedFilter === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-card border border-border hover:border-primary/30 text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <div key={`${item[0]}-${language}`} className="group overflow-hidden rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-300 animate-slide-up">
              <div className="relative h-64 overflow-hidden">
                <img src={images[t.items.indexOf(item)]} alt={item[0] as string} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <a href="#" className="inline-flex items-center justify-center w-10 h-10 bg-background/20 backdrop-blur-md rounded-lg hover:bg-background/30 transition-colors" aria-label={`${item[0]}`}>
                    <ExternalLink className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">{item[1]}</p>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item[0]}</h3>
                <p className="text-sm text-foreground/70 mb-4">{item[2]}</p>
                <div className="flex flex-wrap gap-2">
                  {(item[3] as string[]).map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
