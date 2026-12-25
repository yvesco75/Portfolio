import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/components/LanguageProvider";
import emailjs from '@emailjs/browser';


const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "Yvesgodonou4@gmail.com",
    href: "mailto:Yvesgodonou4@gmail.com",
    color: "#d9482b",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "+229 01 62 05 79 21",
    href: "tel:+2290162057921",
    color: "#d9482b",
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: "Abomey-Calavi, Bénin",
    href: null,
    color: "#d9482b",
  },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/yvesco75",
    color: "hsl(var(--foreground))",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/yves-godonou-b69513205",
    color: "#d9482b",
  },
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const { language } = useLanguage();
  const L = (fr: string, en: string) => (language === "fr" ? fr : en);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault(); // empêche le rechargement
  setIsSubmitting(true);

  const form = e.currentTarget; // référence claire au formulaire

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    toast({
      title: L("Message envoyé !", "Message sent!"),
      description: L("Je vous répondrai dans les plus brefs délais.", "I will reply as soon as possible."),
    });

    form.reset(); // ✅ vide les champs sans toucher à la page
  } catch (error) {
    toast({
      title: L("Erreur", "Error"),
      description: L("Une erreur s'est produite. Veuillez réessayer.", "Something went wrong. Please try again."),
      variant: "destructive",
    });
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <section id="contact" className="py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            {L("Travaillons ensemble", "Let’s work together")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {L("Vous avez un projet en tête ? N'hésitez pas à me contacter !", "Have a project in mind? Get in touch.")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-xl font-heading font-semibold mb-6">
              {L("Envoyez-moi un message", "Send me a message")}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    {L("Nom complet", "Full name")}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder={L("Votre nom","Your name")}
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={L("votre@email.com","you@email.com")}
                    required
                    className="bg-background/50"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  {L("Sujet", "Subject")}
                </label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder={L("Objet de votre message","Message subject")}
                  required
                  className="bg-background/50"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={L("Décrivez votre projet...","Describe your project...")}
                  rows={5}
                  required
                  className="bg-background/50 resize-none"
                />
              </div>
              
              <Button
                type="submit"
                size="lg"
                className="w-full gap-2 bg-[#1c2a6b] hover:bg-[#111a47] border-0 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  L("Envoi en cours...", "Sending...")
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {L("Envoyer le message", "Send message")}
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-xl font-heading font-semibold mb-6">
                {L("Contact direct", "Direct contact")}
              </h3>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    {info.href ? (
                      <a
                        href={info.href}
                        className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
                      >
                        <div
                          className="p-3 rounded-lg"
                          style={{ backgroundColor: `#d9482b20` }}
                        >
                          <info.icon
                            className="w-5 h-5"
                            style={{ color: info.color }}
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground">{language === "en" ? ({ "Téléphone": "Phone", "Localisation": "Location" } as Record<string, string>)[info.label] ?? info.label : info.label}</p>
                          <p className="font-medium group-hover:text-[#d9482b] transition-colors">
                            {info.value}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
                        <div
                          className="p-3 rounded-lg"
                          style={{ backgroundColor: `#d9482b20` }}
                        >
                          <info.icon
                            className="w-5 h-5"
                            style={{ color: info.color }}
                          />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{language === "en" ? ({ "Téléphone": "Phone", "Localisation": "Location" } as Record<string, string>)[info.label] ?? info.label : info.label}</p>
                          <p className="font-medium">{info.value}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-xl font-heading font-semibold mb-6">
                {L("Réseaux sociaux", "Social links")}
              </h3>
              
              <div className="flex gap-4">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    className="flex-1 flex items-center justify-center gap-3 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <link.icon className="w-5 h-5" style={{ color: link.color }} />
                    <span className="font-medium">{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="font-medium text-green-600">{L("Disponible", "Available")}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {L("Ouvert aux nouvelles opportunités freelance et CDI", "Open to freelance and permanent roles")}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
