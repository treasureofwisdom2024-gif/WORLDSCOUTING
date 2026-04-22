import { Users, Target, Heart } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "تنمية الشباب",
    description: "نقدم برامج متنوعة لبناء شخصية الكشاف وتطوير مهاراته القيادية والاجتماعية.",
  },
  {
    icon: Target,
    title: "المغامرة والتحدي",
    description: "رحلات خلوية ومعسكرات تدريبية ومسابقات تبني روح الفريق والمثابرة.",
  },
  {
    icon: Heart,
    title: "خدمة المجتمع",
    description: "نشارك في مبادرات خدمة المجتمع المحلي بالإسكندرية ونغرس قيم العطاء.",
  },
];

const AboutPreview = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-3 block">
            من نحن
          </span>
          <h2 className="font-heading font-black text-3xl md:text-5xl text-foreground mb-4">
            كشافة بروح <span className="text-primary">الفهود</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            نسعى لتكوين جيل واعٍ وقادر على مواجهة التحديات بشجاعة ومسؤولية
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group bg-card rounded-2xl p-8 shadow-scout border border-border hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="text-secondary-foreground" size={28} />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
