import HeroSection from '../components/HeroSection';
import { MapPin, Mail, Phone, Clock, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Button } from '../components/ui/button';
import { motion } from "framer-motion";
import { useSignLanguage } from '../hooks/useSignLanguage';

const Contact = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const [submitted, setSubmitted] = useState(false);
  const { getSignProps } = useSignLanguage();

  const contactInfo = [
    { icon: MapPin, label: isRTL ? "العنوان" : "Address", value: isRTL ? "الإسكندرية، مصر" : "Alexandria, Egypt" },
    { icon: Mail, label: isRTL ? "البريد الإلكتروني" : "Email", value: "info@leopards-scouts.com" },
    { icon: Phone, label: isRTL ? "الهاتف" : "Phone", value: "+20 3 XXX XXXX" },
    { icon: Clock, label: isRTL ? "أوقات النشاط" : "Active Hours", value: isRTL ? "الجمعة والسبت: ٩ صباحًا - ٣ مساءً" : "Fri & Sat: 9 AM - 3 PM" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">

      <HeroSection 
        fullWidth
        title={isRTL ? "اتصل بنا" : "Contact Us"}
        subtitle={isRTL ? "نحن هنا للإجابة على جميع استفساراتكم. تواصلوا معنا عبر أي من القنوات المتاحة." : "We're here to answer all your inquiries. Reach out to us through any of our available channels."}
        badge={isRTL ? "قنوات التواصل" : "Communication Channels"}
        images={[
          "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
        ]}
      />

      {/* Contact Content */}
      <section className="py-24 bg-slate-50">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <h2 className="font-black text-3xl text-slate-900" {...getSignProps("scouting")}>{isRTL ? "معلومات التواصل" : "Contact Info"}</h2>
              <div className="space-y-6">
                {contactInfo.map((info, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.05, x: isRTL ? -10 : 10 }}
                    className="flex items-start gap-6 bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] shadow-sm border border-white/50 hover:shadow-xl hover:border-primary/30 transition-all cursor-pointer"
                    {...getSignProps("scouting")}
                  >
                    <div className="w-14 h-14 rounded-[1.5rem] bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 shadow-inner">
                      <info.icon className="text-primary" size={24} />
                    </div>
                    <div className="mt-1">
                      <h3 className="font-black text-slate-900 text-lg mb-1">{info.label}</h3>
                      <p className="text-slate-500 font-bold">{info.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-slate-900 rounded-[3rem] p-10 border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
                <h3 className="font-black text-white text-2xl mb-6 relative z-10" {...getSignProps("scouting")}>{isRTL ? "كيف تنضم للفهود؟" : "How to join?"}</h3>
                <ol className="space-y-4 text-slate-300 font-bold list-decimal list-inside relative z-10" {...getSignProps("scouting")}>
                  <li>{isRTL ? "املأ نموذج التواصل أو تواصل معنا مباشرة" : "Fill out the contact form or reach out directly"}</li>
                  <li>{isRTL ? "احضر جلسة تعريفية مجانية مع ولي الأمر" : "Attend a free orientation session with a guardian"}</li>
                  <li>{isRTL ? "أكمل استمارة التسجيل والفحص الطبي" : "Complete the registration and medical form"}</li>
                  <li>{isRTL ? "ابدأ رحلتك الكشفية مع عائلة الفهود!" : "Start your scouting journey with us!"}</li>
                </ol>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-2xl border border-border/50">
                <h2 className="font-black text-3xl text-slate-900 mb-8" {...getSignProps("scouting")}>{isRTL ? "أرسل رسالة" : "Send a message"}</h2>
                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 rounded-[2rem] bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto mb-6 shadow-inner" {...getSignProps("cart-success")}>
                      <Send className="text-primary" size={40} />
                    </div>
                    <h3 className="font-black text-3xl text-slate-900 mb-4">{isRTL ? "تم إرسال رسالتك!" : "Message Sent!"}</h3>
                    <p className="text-slate-500 font-bold text-lg">{isRTL ? "شكرًا لتواصلك — سنرد عليك في أقرب وقت ممكن" : "Thanks for reaching out - we'll respond as soon as possible"}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-slate-700 font-black text-sm mb-3" {...getSignProps("scouting")}>{isRTL ? "الاسم الكامل" : "Full Name"}</label>
                      <input
                        type="text"
                        required
                        className="w-full px-6 py-5 rounded-[1.5rem] border-2 border-slate-100 bg-slate-50 text-slate-900 font-bold focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all input-sign-target"
                        data-sign-id="scouting"
                        placeholder={isRTL ? "أدخل اسمك" : "Enter your name"}
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-black text-sm mb-3" {...getSignProps("scouting")}>{isRTL ? "البريد الإلكتروني" : "Email"}</label>
                      <input
                        type="email"
                        required
                        className="w-full px-6 py-5 rounded-[1.5rem] border-2 border-slate-100 bg-slate-50 text-slate-900 font-bold focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all input-sign-target"
                        data-sign-id="scouting"
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-black text-sm mb-3" {...getSignProps("scouting")}>{isRTL ? "رقم الهاتف" : "Phone Number"}</label>
                      <input
                        type="tel"
                        className="w-full px-6 py-5 rounded-[1.5rem] border-2 border-slate-100 bg-slate-50 text-slate-900 font-bold focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all input-sign-target"
                        data-sign-id="scouting"
                        placeholder="+20 1XX XXX XXXX"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-black text-sm mb-3" {...getSignProps("scouting")}>{isRTL ? "نوع الاستفسار" : "Inquiry Type"}</label>
                      <select
                        required
                        className="w-full px-6 py-5 rounded-[1.5rem] border-2 border-slate-100 bg-slate-50 text-slate-900 font-bold focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all"
                        {...getSignProps("scouting")}
                      >
                        <option value="">{isRTL ? "اختر نوع الاستفسار" : "Select inquiry type"}</option>
                        <option>{isRTL ? "الانضمام للمجموعة" : "Joining the group"}</option>
                        <option>{isRTL ? "استفسار عن الأنشطة" : "Inquiry about activities"}</option>
                        <option>{isRTL ? "التطوع كقائد" : "Volunteering as a leader"}</option>
                        <option>{isRTL ? "شراكات ورعايات" : "Partnerships & Sponsorships"}</option>
                        <option>{isRTL ? "استفسار عام" : "General inquiry"}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-700 font-black text-sm mb-3" {...getSignProps("scouting")}>{isRTL ? "الرسالة" : "Message"}</label>
                      <textarea
                        required
                        rows={5}
                        className="w-full px-6 py-5 rounded-[2rem] border-2 border-slate-100 bg-slate-50 text-slate-900 font-bold focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all resize-none input-sign-target"
                        data-sign-id="scouting"
                        placeholder={isRTL ? "اكتب رسالتك هنا..." : "Write your message here..."}
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-primary text-white font-black rounded-2xl py-8 text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all" {...getSignProps("scouting")}>
                      {isRTL ? "إرسال الرسالة" : "Send Message"}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
