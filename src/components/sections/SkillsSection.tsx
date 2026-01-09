import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface Skill {
  name: string;
  level: number;
  color: string;
}

const techSkills: Skill[] = [
  { name: "Flutter & FlutterFlow", level: 90, color: "hsl(var(--flutter))" },
  { name: "Firebase & API REST", level: 85, color: "hsl(var(--firebase))" },
  { name: "Git & GitHub", level: 80, color: "hsl(var(--foreground))" },
  { name: "Python", level: 75, color: "hsl(var(--python))" },
  { name: "SQL & NoSQL", level: 80, color: "hsl(var(--secondary))" },
  { name: "UX/UI Design", level: 70, color: "hsl(var(--accent))" },
];

const tools = [
  "Flutter",
  "FlutterFlow",
  "Firebase",
  "REST API",
  "Git",
  "GitHub",
  "VS Code",
  "Figma",
  "Python",
  "SQL",
  "NoSQL",
  "Cloud Services",
  "Microsoft Office",
  "Responsive Design",
];

const certifications = [
  {
    title: "Applied Data Science Lab",
    issuer: "WorldQuant University",
    year: "2024",
    badge: "Credly",
  },
  {
    title: "Initiation à l'Intelligence Artificielle",
    issuer: "MTN TITA",
    year: "2023",
  },
  {
    title: "Égalité Femmes-Hommes dans l'Éducation",
    issuer: "Formation continue",
    year: "2025",
  },
  {
    title: "MOOC Objectif 2030",
    issuer: "Droit et Économie de l'Environnement",
    year: "2022",
  },
];

const SkillBar = ({ skill, index }: { skill: Skill; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-medium">{skill.name}</span>
        <span className="text-sm text-muted-foreground">{skill.level}%</span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: skill.color }}
        />
      </div>
    </div>
  );
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Compétences
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Mon expertise technique
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Des compétences solides en développement mobile et analyse de données
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skills Bars */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-xl font-heading font-semibold mb-6">
              Compétences techniques
            </h3>
            <div className="space-y-6">
              {techSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Tools & Certifications */}
          <div className="space-y-8">
            {/* Tools */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-xl font-heading font-semibold mb-6">
                Outils & Technologies
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 rounded-lg bg-card border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-xl font-heading font-semibold mb-6">
                Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-start justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div>
                      <p className="font-medium">{cert.title}</p>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {cert.badge && (
                        <span className="px-2 py-1 text-xs rounded bg-secondary/20 text-secondary">
                          {cert.badge}
                        </span>
                      )}
                      <span className="text-sm text-muted-foreground">{cert.year}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
