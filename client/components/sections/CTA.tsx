import { Calendar, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/language";

const copy = {
  en: {
    title: "Ready to make your brand look public-ready?",
    body: "Send us your goal, location, timeline, and platforms. Our team will suggest the right production package for your campaign, event, product, or company profile.",
    whatsapp: "WhatsApp the Team",
    consult: "Request Consultation",
  },
  ar: {
    title: "جاهز لتجعل علامتك تظهر بشكل احترافي أمام الجمهور؟",
    body: "أرسل لنا الهدف والموقع والمدة والمنصات المطلوبة. سيقترح فريقنا باقة الإنتاج المناسبة لحملتك أو فعاليتك أو منتجك أو ملف شركتك.",
    whatsapp: "راسل الفريق واتساب",
    consult: "اطلب استشارة",
  },
};

export default function CTA() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 items-center">
          <div className="text-center lg:text-start">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 animate-slide-up">{t.title}</h2>
            <p className="text-lg lg:text-xl text-primary-foreground/80 max-w-3xl mb-10 leading-relaxed animate-slide-up">
              {t.body}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up">
              <a href="https://wa.me/your-number" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-all duration-300">
                <MessageCircle className="w-5 h-5 mr-2" />
                {t.whatsapp}
              </a>
              <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 bg-primary-foreground/10 border border-primary-foreground/25 hover:bg-primary-foreground/15 text-primary-foreground font-semibold rounded-lg transition-all duration-300">
                <Calendar className="w-5 h-5 mr-2" />
                {t.consult}
              </a>
            </div>
          </div>

          <img
            src="/assets/event-production.svg"
            alt="Public campaign production event"
            className="h-[440px] w-full rounded-lg object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
