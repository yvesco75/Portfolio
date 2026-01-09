import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Phone, Mail, Globe, Heart, Briefcase } from "lucide-react";

const personalInfo = [
  { icon: Calendar, label: "Né le", value: "19 Mai 1999" },
  { icon: MapPin, label: "Localisation", value: "Abomey-Calavi, Bénin" },
  { icon: Phone, label: "Téléphone", value: "+229 62 05 79 21" },
  { icon: Mail, label: "Email", value: "yvesgodonou4@gmail.com" },
];

const languages = [
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Intermédiaire" },
  { name: "Fon", level: "Maternelle" },
  { name: "Goun", level: "Maternelle" },
];

const interests = ["Football", "Musique & Danse", "Lecture & Poésie", "Voyages"];

const softSkills = ["Polyvalent", "Rigoureux", "Orienté solution", "Sens du service"];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
            À propos
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Qui suis-je ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Développeur Mobile avec une formation en économie et une passion pour l'innovation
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
              <h3 className="text-xl font-heading font-semibold">Mon Parcours</h3>
            </div>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              Développeur Mobile <span className="text-flutter font-medium">Flutter</span> avec une formation en économie 
              et une certification en analyse de données. Mon expérience combine le développement d'applications 
              mobiles innovantes et la relation client multicanal.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Polyvalent, rigoureux et orienté solution, je combine compétences techniques et sens du service 
              pour créer des applications performantes. Actuellement en freelance, je développe des applications 
              pour divers secteurs : marché, santé, et plus encore.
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
                <h3 className="font-heading font-semibold">Langues</h3>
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
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                      {lang.level}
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
                <h3 className="font-heading font-semibold">Intérêts</h3>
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
                    {interest}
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
              <h3 className="font-heading font-semibold mb-4">Qualités</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary"
                  >
                    {skill}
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
