// src/components/LanguageProvider.tsx
import { createContext, useContext, useState, ReactNode } from "react";

type Language = "fr" | "en";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const translations = {
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.skills": "Compétences",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "nav.cv": "CV",
    
    // Hero Section
    "hero.welcome": "👋 Bienvenue sur mon portfolio",
    "hero.iam": "Je suis",
    "hero.name": "Finagnon Yves GODONOU",
    "hero.title": "Développeur Mobile",
    "hero.description": "Passionné par la création d'applications mobiles innovantes et performantes. Je combine compétences techniques et sens du service pour des solutions sur mesure.",
    "hero.location": "Abomey-Calavi, Bénin",
    "hero.contact": "Me contacter",
    "hero.download": "Télécharger CV",
    
    // About Section
    "about.badge": "À propos",
    "about.title": "Qui suis-je ?",
    "about.subtitle": "Développeur Mobile avec une formation en économie et une passion pour l'innovation",
    "about.journey": "Mon Parcours",
    "about.bio1": "Développeur Mobile Flutter avec une formation en économie et une certification en analyse de données. Mon expérience combine le développement d'applications mobiles innovantes et la relation client multicanal.",
    "about.bio2": "Polyvalent, rigoureux et orienté solution, je combine compétences techniques et sens du service pour créer des applications performantes. Actuellement en freelance, je développe des applications pour divers secteurs : marché, santé, et plus encore.",
    "about.born": "Né le",
    "about.born.value": "19 Mai 1999",
    "about.location": "Localisation",
    "about.location.value": "Abomey-Calavi, Bénin",
    "about.phone": "Téléphone",
    "about.phone.value": "+229 01 62 05 79 21",
    "about.email": "Email",
    "about.email.value": "Yvesgodonou4@gmail.com",
    "about.languages": "Langues",
    "about.interests": "Intérêts",
    "about.qualities": "Qualités",
    
    // Languages
    "lang.french": "Français",
    "lang.english": "Anglais",
    "lang.fon": "Fon",
    "lang.goun": "Goun",
    "lang.fluent": "Courant",
    "lang.intermediate": "Intermédiaire",
    "lang.native": "Maternelle",
    
    // Interests
    "interest.football": "Football",
    "interest.music": "Musique & Danse",
    "interest.reading": "Lecture & Poésie",
    "interest.travel": "Voyages",
    
    // Soft Skills
    "skill.versatile": "Polyvalent",
    "skill.rigorous": "Rigoureux",
    "skill.solution": "Orienté solution",
    "skill.service": "Sens du service",
    
    // Skills Section
    "skills.badge": "Compétences",
    "skills.title": "Mon expertise technique",
    "skills.subtitle": "Des compétences solides en développement mobile et analyse de données",
    "skills.technical": "Compétences techniques",
    "skills.tools": "Outils & Technologies",
    "skills.certifications": "Certifications",
    
    // Projects Section
    "projects.badge": "Portfolio",
    "projects.title": "Projets & Expériences",
    "projects.subtitle": "Découvrez mes réalisations et mon parcours professionnel",
    "projects.experience": "Expérience professionnelle",
    "projects.code": "Code",
    "projects.demo": "Demo",
    
    // Contact Section
    "contact.badge": "Contact",
    "contact.title": "Travaillons ensemble",
    "contact.subtitle": "Vous avez un projet en tête ? N'hésitez pas à me contacter !",
    "contact.send": "Envoyez-moi un message",
    "contact.name": "Nom complet",
    "contact.subject": "Sujet",
    "contact.message": "Message",
    "contact.placeholder.name": "Votre nom",
    "contact.placeholder.email": "votre@email.com",
    "contact.placeholder.subject": "Objet de votre message",
    "contact.placeholder.message": "Décrivez votre projet...",
    "contact.sending": "Envoi en cours...",
    "contact.submit": "Envoyer le message",
    "contact.direct": "Contact direct",
    "contact.social": "Réseaux sociaux",
    "contact.available": "Disponible",
    "contact.availability": "Ouvert aux nouvelles opportunités freelance et CDI",
    
    // Footer
    "footer.made": "Fait avec",
    "footer.by": "par",
    "footer.rights": "Tous droits réservés",
    
    // Toast messages
    "toast.success": "Message envoyé !",
    "toast.description": "Je vous répondrai dans les plus brefs délais.",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.cv": "Resume",
    
    // Hero Section
    "hero.welcome": "👋 Welcome to my portfolio",
    "hero.iam": "I am",
    "hero.name": "Finagnon Yves GODONOU",
    "hero.title": "Mobile Developer",
    "hero.description": "Passionate about creating innovative and high-performance mobile applications. I combine technical skills and service mindset for custom solutions.",
    "hero.location": "Abomey-Calavi, Benin",
    "hero.contact": "Contact me",
    "hero.download": "Download Resume",
    
    // About Section
    "about.badge": "About",
    "about.title": "Who am I?",
    "about.subtitle": "Mobile Developer with economics background and passion for innovation",
    "about.journey": "My Journey",
    "about.bio1": "Flutter Mobile Developer with economics training and data analysis certification. My experience combines innovative mobile app development and multichannel customer relations.",
    "about.bio2": "Versatile, rigorous and solution-oriented, I combine technical skills and service mindset to create high-performance applications. Currently freelancing, I develop applications for various sectors: marketplace, healthcare, and more.",
    "about.born": "Born on",
    "about.born.value": "May 19, 1999",
    "about.location": "Location",
    "about.location.value": "Abomey-Calavi, Benin",
    "about.phone": "Phone",
    "about.phone.value": "+229 01 62 05 79 21",
    "about.email": "Email",
    "about.email.value": "Yvesgodonou4@gmail.com",
    "about.languages": "Languages",
    "about.interests": "Interests",
    "about.qualities": "Qualities",
    
    // Languages
    "lang.french": "French",
    "lang.english": "English",
    "lang.fon": "Fon",
    "lang.goun": "Goun",
    "lang.fluent": "Fluent",
    "lang.intermediate": "Intermediate",
    "lang.native": "Native",
    
    // Interests
    "interest.football": "Football",
    "interest.music": "Music & Dance",
    "interest.reading": "Reading & Poetry",
    "interest.travel": "Travel",
    
    // Soft Skills
    "skill.versatile": "Versatile",
    "skill.rigorous": "Rigorous",
    "skill.solution": "Solution-oriented",
    "skill.service": "Service-minded",
    
    // Skills Section
    "skills.badge": "Skills",
    "skills.title": "My technical expertise",
    "skills.subtitle": "Strong skills in mobile development and data analysis",
    "skills.technical": "Technical Skills",
    "skills.tools": "Tools & Technologies",
    "skills.certifications": "Certifications",
    
    // Projects Section
    "projects.badge": "Portfolio",
    "projects.title": "Projects & Experience",
    "projects.subtitle": "Discover my achievements and professional journey",
    "projects.experience": "Professional Experience",
    "projects.code": "Code",
    "projects.demo": "Demo",
    
    // Contact Section
    "contact.badge": "Contact",
    "contact.title": "Let's work together",
    "contact.subtitle": "Have a project in mind? Feel free to contact me!",
    "contact.send": "Send me a message",
    "contact.name": "Full name",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.placeholder.name": "Your name",
    "contact.placeholder.email": "your@email.com",
    "contact.placeholder.subject": "Subject of your message",
    "contact.placeholder.message": "Describe your project...",
    "contact.sending": "Sending...",
    "contact.submit": "Send message",
    "contact.direct": "Direct Contact",
    "contact.social": "Social Networks",
    "contact.available": "Available",
    "contact.availability": "Open to new freelance and full-time opportunities",
    
    // Footer
    "footer.made": "Made with",
    "footer.by": "by",
    "footer.rights": "All rights reserved",
    
    // Toast messages
    "toast.success": "Message sent!",
    "toast.description": "I will reply to you as soon as possible.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    if (saved === "fr" || saved === "en") return saved;
    
    const browserLang = navigator.language.toLowerCase();
    return browserLang.startsWith("fr") ? "fr" : "en";
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.fr] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}