import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Phone, Mail, Globe, Heart, Briefcase } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const languages = [
  { name: "lang.french", level: "lang.fluent" },
  { name: "lang.english", level: "lang.intermediate" },
  { name: "lang.fon", level: "lang.native" },
  { name: "lang.goun", level: "lang.native" },
];

const interests = ["interest.football", "interest.music", "interest.reading", "interest.travel"];
const softSkills = ["skill.versatile", "skill.rigorous", "skill.solution", "skill.service"];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const personalInfo = [
    { icon: Calendar, label: t("about.born"), value: t("about.born.value") },
    { icon: MapPin, label: t("about.location"), value: t("about.location.value") },
    { icon: Phone, label: t("about.phone"), value: t("about.phone.value") },
    { icon: Mail, label: t("about.email"), value: t("about.email.value") },
  ];

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            {t("about.badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            {t("about.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("about.subtitle")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 glass rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">{t("about.journey")}</h3>
            </div>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t("about.bio1")}
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              {t("about.bio2")}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {personalInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                >
                  <info.icon className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">{info.label}</p>
                    <p className="text-sm font-medium">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Side Cards */}
          <div className="space-y-6">
            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-secondary/10">
                  <Globe className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-heading font-semibold">{t("about.languages")}</h3>
              </div>
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <motion.div
                    key={lang.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex justify-between items-center"
                  >
                    <span className="font-medium">{t(lang.name)}</span>
                    <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                      {t(lang.level)}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-heading font-semibold">{t("about.interests")}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="px-3 py-1 text-sm rounded-full bg-accent/10 text-accent"
                  >
                    {t(interest)}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="font-heading font-semibold mb-4">{t("about.qualities")}</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary"
                  >
                    {t(skill)}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};