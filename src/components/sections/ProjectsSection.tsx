// src/components/sections/ProjectsSection.tsx
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Smartphone, Database, Users, CreditCard, Brain, BookOpen, Calculator, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/LanguageProvider";

interface Project {
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  tags: string[];
  icon: React.ElementType;
  color: string;
  year: string;
  type: string;
  typeEn: string;
  githubUrl: string;
  demoUrl?: string;
}

const projects: Project[] = [
  {
    title: "Applied Data Science Lab",
    titleEn: "Applied Data Science Lab",
    description: "Huit projets de bout en bout avec WorldQuant University, attestés par un badge Credly vérifiable.",
    descriptionEn: "Eight end-to-end projects with WorldQuant University, certified by a verifiable Credly badge.",
    tags: ["Python", "Data Science"],
    icon: BarChart3,
    color: "hsl(var(--python))",
    year: "2024",
    type: "Analyse de Données",
    typeEn: "Data Analysis",
    githubUrl: "",
    demoUrl: "https://www.credly.com/badges/f1836e98-b63c-4146-a99f-4bb4e96672ca",
  },
  {
    title: "AgroVoix Bénin",
    titleEn: "AgroVoix Benin",
    description: "En cours (cadrage) : service vocal en fon sur les prix des marchés agricoles.",
    descriptionEn: "In progress (scoping): a voice service in Fon for agricultural market prices.",
    tags: ["Économétrie", "Prévision", "Voix"],
    icon: Database,
    color: "hsl(var(--accent))",
    year: "2026",
    type: "Projet en cours",
    typeEn: "In progress",
    githubUrl: "",
  },
  {
    title: "DCLIC-Pay",
    titleEn: "DCLIC-Pay",
    description: "Application mobile de paiement et transfert d'argent. Solution complète de gestion des transactions financières.",
    descriptionEn: "Mobile payment and money transfer application. Complete financial transaction management solution.",
    tags: ["Flutter", "Firebase", "API REST", "UX/UI"],
    icon: CreditCard,
    color: "hsl(var(--flutter))",
    year: "2024",
    type: "Application Mobile",
    typeEn: "Mobile App",
    githubUrl: "https://github.com/yvesco75/DCLIC-Pay",
  },
  {
    title: "Assistant Médical IA",
    titleEn: "Medical AI Assistant",
    description: "Application de santé intelligente avec IA pour le diagnostic et le suivi médical. Intégration d'algorithmes d'apprentissage automatique.",
    descriptionEn: "Intelligent health app with AI for diagnosis and medical monitoring. Integration of machine learning algorithms.",
    tags: ["Flutter", "IA", "Machine Learning", "Firebase"],
    icon: Brain,
    color: "hsl(var(--secondary))",
    year: "2024",
    type: "Application Santé",
    typeEn: "Health App",
    githubUrl: "https://github.com/yvesco75/Assitant-medical-IA",
  },
  {
    title: "Prédiction du Diabète",
    titleEn: "Diabetes Prediction",
    description: "Modèle de Machine Learning pour prédire le diabète. Analyse de données médicales avec visualisations interactives et rapport détaillé.",
    descriptionEn: "Machine Learning model to predict diabetes. Medical data analysis with interactive visualizations and detailed report.",
    tags: ["Python", "Scikit-learn", "Pandas", "Data Viz"],
    icon: BarChart3,
    color: "hsl(var(--python))",
    year: "2024",
    type: "Analyse de Données",
    typeEn: "Data Analysis",
    githubUrl: "https://github.com/yvesco75/Diab-te_Pr-dictions",
  },
  {
    title: "Gestion Trésorerie",
    titleEn: "Treasury Management",
    description: "Système de gestion de trésorerie pour entreprises. Suivi des flux financiers et génération de rapports détaillés.",
    descriptionEn: "Treasury management system for businesses. Financial flow tracking and detailed report generation.",
    tags: ["Flutter", "Dart", "Finance", "Dashboard"],
    icon: Calculator,
    color: "hsl(var(--accent))",
    year: "2024",
    type: "Gestion Financière",
    typeEn: "Financial Management",
    githubUrl: "https://github.com/yvesco75/tresorerie--gestion",
  },
  {
    title: "Simulateur Financier",
    titleEn: "Financial Simulator",
    description: "Outil de simulation financière pour planification budgétaire et projections. Calculs avancés et visualisations interactives.",
    descriptionEn: "Financial simulation tool for budget planning and projections. Advanced calculations and interactive visualizations.",
    tags: ["Flutter", "Dart", "Calculs", "Visualisation"],
    icon: Database,
    color: "hsl(var(--python))",
    year: "2024",
    type: "Outil Financier",
    typeEn: "Financial Tool",
    githubUrl: "https://github.com/yvesco75/simulateur-financier",
  },
  {
    title: "Système Bibliothèque",
    titleEn: "Library System",
    description: "Application complète de gestion de bibliothèque avec frontend React et backend robuste. Gestion des emprunts et catalogues.",
    descriptionEn: "Complete library management application with React frontend and robust backend. Loan and catalog management.",
    tags: ["React", "Node.js", "MongoDB", "API REST"],
    icon: BookOpen,
    color: "hsl(var(--primary))",
    year: "2024",
    type: "Application Web",
    typeEn: "Web App",
    githubUrl: "https://github.com/yvesco75/biblio-frontend",
  },
];

const experiences = [
  {
    role: "Développeur Mobile Flutter & FlutterFlow",
    roleEn: "Flutter & FlutterFlow Mobile Developer",
    company: "Freelance",
    period: "2024 - Présent",
    periodEn: "2024 - Present",
    description: "Conception et développement d'applications mobiles. Publication sur Play Store et App Store.",
    descriptionEn: "Mobile app design and development. Publishing on Play Store and App Store.",
    color: "hsl(var(--primary))",
  },
  {
    role: "Conseiller Relation Client à Distance",
    roleEn: "Remote Customer Relations Advisor",
    company: "Média Contact Bénin - MTN",
    period: "2022 - 2025",
    periodEn: "2022 - 2025",
    description: "Gestion multicanal (vocal, WhatsApp, SMS, web). Résolution des réclamations et veille technologique.",
    descriptionEn: "Multichannel management (voice, WhatsApp, SMS, web). Complaint resolution and technology watch.",
    color: "hsl(var(--secondary))",
  },
  {
    role: "Rédacteur Web & Photographe",
    roleEn: "Web Writer & Photographer",
    company: "Global Sports Management",
    period: "2021 - 2023",
    periodEn: "2021 - 2023",
    description: "Rédaction d'articles sportifs et couverture photo des matchs de football.",
    descriptionEn: "Sports article writing and photo coverage of football matches.",
    color: "hsl(var(--accent))",
  },
];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t, language } = useLanguage();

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
            {t("projects.badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            {t("projects.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("projects.subtitle")}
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
                  {language === "fr" ? project.type : project.typeEn}
                </span>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold mb-2">
                  {language === "fr" ? project.title : project.titleEn}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {language === "fr" ? project.description : project.descriptionEn}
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
                  {project.githubUrl && <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 gap-2"
                    onClick={() => window.open(project.githubUrl, "_blank")}
                  >
                    <Github className="w-4 h-4" />
                    {t("projects.code")}
                  </Button>}
                  {project.demoUrl && (
                    <Button 
                      size="sm" 
                      className="flex-1 gap-2"
                      onClick={() => window.open(project.demoUrl, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t("projects.demo")}
                    </Button>
                  )}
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
            {t("projects.experience")}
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
                    <h4 className="font-heading font-semibold">
                      {language === "fr" ? exp.role : exp.roleEn}
                    </h4>
                    <span className="text-sm text-muted-foreground">
                      {language === "fr" ? exp.period : exp.periodEn}
                    </span>
                  </div>
                  <p
                    className="text-sm font-medium mb-2"
                    style={{ color: exp.color }}
                  >
                    {exp.company}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {language === "fr" ? exp.description : exp.descriptionEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};