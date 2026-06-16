import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language";

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsVisible(true), { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let currentCount = 0;
    const interval = setInterval(() => {
      currentCount += target / 50;
      if (currentCount >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(currentCount));
      }
    }, 30);
    return () => clearInterval(interval);
  }, [isVisible, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const copy = {
  en: {
    title: "Company in Numbers",
    intro: "Capacity, experience, and delivery structure for brands that need content at a public standard.",
    stats: ["Delivered Assets", "Client Projects", "Business Sectors", "Production Units"],
  },
  ar: {
    title: "الشركة بالأرقام",
    intro: "قدرة وخبرة وتنظيم تسليم للعلامات التي تحتاج محتوى بمستوى عام واحترافي.",
    stats: ["ملفات مسلمة", "مشاريع عملاء", "قطاعات عمل", "وحدات إنتاج"],
  },
};

export default function Stats() {
  const { language } = useLanguage();
  const t = copy[language];
  const values = [
    [1000, "+"],
    [180, "+"],
    [12, "+"],
    [6, ""],
  ] as const;

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 items-center mb-16 animate-slide-up">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">{t.title}</h2>
            <p className="text-lg text-foreground/70 max-w-3xl">{t.intro}</p>
          </div>
          <img
            src="/assets/sections/company-numbers.jpg"
            alt="Company team reviewing content performance"
            className="h-72 w-full rounded-lg object-cover shadow-xl"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.stats.map((label, i) => (
            <div key={label} className="relative text-center p-8 bg-card rounded-lg border border-border hover:border-primary/30 transition-all duration-300 group animate-slide-up">
              <div className="text-5xl lg:text-6xl font-bold text-primary mb-4 group-hover:scale-105 transition-transform duration-300">
                <AnimatedCounter target={values[i][0]} suffix={values[i][1]} />
              </div>
              <p className="text-lg font-semibold text-foreground/80">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
