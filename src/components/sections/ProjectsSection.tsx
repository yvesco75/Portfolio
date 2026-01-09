import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Smartphone, Database, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: React.ElementType;
  color: string;
  year: string;
  type: string;
}

const projects: Project[] = [
  {
    title: "Application Marché",
    description: "Application mobile pour la gestion et le commerce local. Intégration Firebase, authentification utilisateur et géolocalisation.",
    tags: ["Flutter", "Firebase", "REST API", "UX/UI"],
    icon: Smartphone,
    color: "hsl(var(--flutter))",
    year: "2024",
    type: "Mobile App",
  },
  {
    title: "App Santé",
    description: "Solution mobile pour le suivi de santé et rendez-vous médicaux. Système de notifications et tableau de bord patient.",
    tags: ["Flutter", "FlutterFlow", "Firebase", "Cloud"],
    icon: Users,
    color: "hsl(var(--secondary))",
    year: "2024",
    type: "Mobile App",
  },
  {
    title: "Analyse de Données",
    description: "Projet de data science réalisé dans le cadre de la certification WorldQuant University. Analyse et visualisation de données.",
    tags: ["Python", "SQL", "Data Analysis", "Visualisation"],
    icon: Database,
    color: "hsl(var(--python))",
    year: "2024",
    type: "Data Science",
  },
];

const experiences = [
  {
    role: "Développeur Mobile Flutter & FlutterFlow",
    company: "Freelance",
    period: "2024 - Présent",
    description: "Conception et développement d'applications mobiles. Publication sur Play Store et App Store.",
    color: "hsl(var(--primary))",
  },
  {
    role: "Conseiller Relation Client à Distance",
    company: "Média Contact Bénin - MTN",
    period: "2022 - 2025",
    description: "Gestion multicanal (vocal, WhatsApp, SMS, web). Résolution des réclamations et veille technologique.",
    color: "hsl(var(--secondary))",
  },
  {
    role: "Rédacteur Web & Photographe",
    company: "Global Sports Management",
    period: "2021 - 2023",
    description: "Rédaction d'articles sportifs et couverture photo des matchs de football.",
    color: "hsl(var(--accent))",
  },
];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Projets & Expériences
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez mes réalisations et mon parcours professionnel
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -8 }}
              className="group glass rounded-2xl overflow-hidden"
            >
              {/* Project Header */}
              <div
                className="h-48 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: `${project.color}20` }}
              >
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-6 rounded-2xl bg-card/90 shadow-lg"
                >
                  <project.icon
                    className="w-12 h-12"
                    style={{ color: project.color }}
                  />
                </motion.div>
                
                {/* Year Badge */}
                <span className="absolute top-4 right-4 px-3 py-1 text-xs font-medium rounded-full bg-card/90">
                  {project.year}
                </span>
                
                {/* Type Badge */}
                <span
                  className="absolute top-4 left-4 px-3 py-1 text-xs font-medium rounded-full text-white"
                  style={{ backgroundColor: project.color }}
                >
                  {project.type}
                </span>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded bg-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Github className="w-4 h-4" />
                    Code
                  </Button>
                  <Button size="sm" className="flex-1 gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-heading font-semibold text-center mb-12">
            Expérience professionnelle
          </h3>
          
          <div className="max-w-3xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="relative pl-8 pb-8 last:pb-0"
              >
                {/* Timeline Line */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5"
                  style={{ backgroundColor: exp.color }}
                />
                
                {/* Timeline Dot */}
                <div
                  className="absolute left-0 top-0 w-4 h-4 rounded-full -translate-x-1/2 border-4 border-background"
                  style={{ backgroundColor: exp.color }}
                />

                <div className="glass rounded-xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h4 className="font-heading font-semibold">{exp.role}</h4>
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <p
                    className="text-sm font-medium mb-2"
                    style={{ color: exp.color }}
                  >
                    {exp.company}
                  </p>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
