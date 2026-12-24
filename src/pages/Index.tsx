import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";
import photo from "@/assets/profile-photo.jpg";
import { ContactSection } from "@/components/sections/ContactSection";

// Maïs : écart moyen (%) à la moyenne mobile sur 12 mois, janvier à décembre
const mais = [-1.6,0.4,3.4,8.6,10.8,9.3,7.5,4.3,-5.0,-12.6,-13.8,-6.8];
const moisNoms = {
  fr: ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"],
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
};
const gh = "https://github.com/yvesco75/";

const projets = [
  ["Prédiction du diabète", "Diabetes prediction", "Comparaison de trois modèles de classification (arbre, forêt aléatoire, XGBoost) en Python.", "Comparison of three classification models (tree, random forest, XGBoost) in Python.", "Diab-te_Pr-dictions"],
  ["Gestion de trésorerie", "Cash flow management", "Application Python de suivi des flux, du budget et de prévision du solde.", "Python app to track cash flows and budget, and forecast the balance.", "tresorerie--gestion"],
  ["Simulateur financier", "Financial simulator", "Outil interactif de simulation avec Streamlit et Plotly.", "Interactive simulation tool built with Streamlit and Plotly.", "simulateur-financier"],
  ["DCLIC-Pay", "DCLIC-Pay", "Application mobile Flutter de paiement et de transfert.", "Flutter mobile app for payments and transfers.", "DCLIC-Pay"],
];

const lien = "underline underline-offset-4 text-[#0f5e66] dark:text-[#6fc3cc]";
const titre = "text-2xl md:text-3xl font-bold mb-5";
const bouton = "rounded-full border border-border px-3 py-1 hover:border-[#0f5e66] transition-colors";

export default function Index() {
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [choix, setChoix] = useState(4);
  function L<T>(fr: T, en: T) { return language === "fr" ? fr : en; }
  const sombre = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "Georgia, serif" }}>
      <main className="mx-auto max-w-3xl px-5">
        <style>{`
          html{scroll-behavior:smooth}
          @keyframes pousse{from{transform:scaleY(0)}}
          @keyframes entre{from{opacity:0;transform:translateY(14px)}}
          .barre{animation:pousse .7s cubic-bezier(.2,.7,.3,1) backwards}
          .entre{animation:entre .7s ease-out backwards}
          @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.barre,.entre{animation:none}}
        `}</style>
        <nav className="flex flex-wrap items-center gap-5 py-6">
          <a href="#agrovoix">{L("Étude de cas","Case study")}</a>
          <a href="#projets">{L("Projets","Projects")}</a>
          <a href="#contact">Contact</a>
          <a className={lien} href="/CV_Yves_GODONOU.pdf" download>{L("Télécharger mon CV","Download my CV (French)")}</a>
          <span className="ml-auto flex gap-2">
            <button className={bouton} onClick={() => setLanguage(language === "fr" ? "en" : "fr")} aria-label={L("Passer en anglais","Switch to French")}>{L("EN","FR")}</button>
            <button className={bouton} onClick={() => setTheme(sombre ? "light" : "dark")} aria-label={sombre ? L("Mode clair","Light mode") : L("Mode sombre","Dark mode")}>
              {sombre ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </span>
        </nav>

        <header className="entre flex flex-col-reverse md:flex-row md:items-center gap-8 py-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-6xl font-bold mb-5">Finagnon Yves Godonou</h1>
            <p className="text-xl md:text-2xl mb-3">{L("Data analyst, en master d’Économétrie et Statistique Appliquée.","Data analyst, studying for a master’s in Applied Econometrics and Statistics.")}</p>
            <p className="text-lg text-muted-foreground">{L("Économiste de formation, à Abomey-Calavi. J’étudie les prix des marchés béninois avec Python, et je développe aussi des applications mobiles.","Trained as an economist, based in Abomey-Calavi, Benin. I study Beninese market prices with Python, and I also build mobile apps.")}</p>
          </div>
          <img src={photo} alt={L("Portrait de Finagnon Yves Godonou","Portrait of Finagnon Yves Godonou")} className="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover ring-4 ring-[#0f5e66] ring-offset-4 ring-offset-background" />
        </header>

        <section id="agrovoix" className="border-t border-border py-12">
          <h2 className={titre}>{L("AgroVoix : quand le maïs est-il cher au Bénin ?","AgroVoix: when is maize expensive in Benin?")}</h2>
          <p className="mb-4">{L("Analyse en cours sur 50 marchés et 81 mois (février 2020 à octobre 2026). Touchez une barre pour lire le mois.","Ongoing analysis of 50 markets over 81 months (February 2020 to October 2026). Tap a bar to read the month.")}</p>
          <p className="text-2xl font-bold mb-4" aria-live="polite">{moisNoms[language][choix]}: {mais[choix] > 0 ? "+" : ""}{mais[choix].toLocaleString(language)} %</p>
          <figure>
            <div className="grid grid-cols-12 gap-1 h-56">
              {mais.map((v, i) => (
                <button key={i} className="relative h-full" onClick={() => setChoix(i)} onMouseEnter={() => setChoix(i)} onFocus={() => setChoix(i)} aria-label={`${moisNoms[language][i]} ${v} %`}>
                  <span className={`barre absolute inset-x-0 transition-opacity ${v >= 0 ? "origin-bottom" : "origin-top"} ${i === choix ? "" : "opacity-50"} bg-[#0f5e66] dark:bg-[#6fc3cc]`}
                    style={{ height: Math.abs(v) / 28 * 100 + "%", [v >= 0 ? "bottom" : "top"]: "50%", animationDelay: i * 60 + "ms" }} />
                  <span className="absolute -bottom-6 inset-x-0 text-center text-sm">{moisNoms[language][i][0]}</span>
                </button>
              ))}
            </div>
            <figcaption className="mt-10 text-sm text-muted-foreground">
              {L("Écart à la moyenne mobile sur 12 mois, prix médian national. Source : Banque mondiale,","Deviation from the 12-month moving average, national median price. Source: World Bank,")} <a className={lien} href="https://microdata.worldbank.org/catalog/8636">Real Time Food Prices, Bénin</a> (B. P. J. Andrée). {L("Une partie des prix est estimée par modèle.","Some prices are model estimates.")}
            </figcaption>
          </figure>
          <p className="mt-6">{L("Ensuite : prévision des prix et prototype de service vocal en fon.","Next: price forecasting and a voice service prototype in Fon.")} <a className={lien} href={gh + "agrovoix-benin"}>{L("Voir le code","View the code")}</a></p>
        </section>

        <section id="projets" className="border-t border-border py-12">
          <h2 className={titre}>{L("Autres projets","Other projects")}</h2>
          {projets.map(([fr, en, tfr, ten, depot]) => (
            <article key={depot} className="mb-3 border-l-2 border-border pl-4 py-2 transition-all hover:border-[#0f5e66] hover:translate-x-1">
              <h3 className="font-bold text-lg"><a className={lien} href={gh + depot}>{L(fr, en)}</a></h3>
              <p>{L(tfr, ten)}</p>
            </article>
          ))}
        </section>

        <section className="border-t border-border py-12">
          <h2 className={titre}>{L("Formation","Education")}</h2>
          <ul className="mb-10 space-y-2">
            <li>{L(<><b>Master en Économétrie et Statistique Appliquée</b>, FASEG-UAC (en cours, 1er semestre, 2026)</>, <><b>Master’s in Applied Econometrics and Statistics</b>, FASEG-UAC (in progress, first semester, 2026)</>)}</li>
            <li>{L(<>Développeur Mobile Junior, programme DCLIC (2024 – 2025)</>, <>Junior Mobile Developer, DCLIC programme (2024 – 2025)</>)}</li>
            <li>{L(<>Licence Professionnelle en Économie, FASEG-UAC (2017 – 2020)</>, <>Professional Bachelor’s in Economics, FASEG-UAC (2017 – 2020)</>)}</li>
          </ul>
          <h2 className={titre}>{L("Expérience","Experience")}</h2>
          <ul className="mb-10 space-y-2">
            <li>{L(<><b>Développeur mobile Flutter et FlutterFlow</b>, freelance (2024 – présent)</>, <><b>Flutter and FlutterFlow mobile developer</b>, freelance (2024 – present)</>)}</li>
            <li>{L(<><b>Conseiller relation client à distance</b>, Média Contact Bénin, campagne MTN (2022 – 2025)</>, <><b>Remote customer service advisor</b>, Média Contact Bénin, MTN campaign (2022 – 2025)</>)}</li>
            <li>{L(<><b>Rédacteur web et photographe</b>, Global Sports Management (2021 – 2023)</>, <><b>Web writer and photographer</b>, Global Sports Management (2021 – 2023)</>)}</li>
          </ul>
          <h2 className={titre}>{L("Certifications","Certifications")}</h2>
          <ul className="mb-10 space-y-2">
            <li><a className={lien} href="https://www.credly.com/badges/f1836e98-b63c-4146-a99f-4bb4e96672ca">Applied Data Science Lab, WorldQuant University</a> {L("(huit projets)","(eight projects)")}</li>
            <li>{L(<>Analyse de données, FORCE-N</>, <>Data analysis, FORCE-N</>)}</li>
            <li>{L(<>École d’été sur l’IA, Fondation Vallet, Bénin Excellence et PNUD (2026)</>, <>AI Summer School, Vallet Foundation, Bénin Excellence and UNDP (2026)</>)}</li>
            <li>{L(<>Assistant suivi et évaluation, D’croch / ABED Academy</>, <>Monitoring and evaluation assistant, D’croch / ABED Academy</>)}</li>
          </ul>
          <h2 className={titre}>{L("Compétences et langues","Skills and languages")}</h2>
          <ul className="mb-10 space-y-2">
            <li>Python, SQL et NoSQL, Excel, Git, Flutter, Firebase</li>
            <li>{L(<>Français courant, anglais intermédiaire, fon et goun (langues maternelles)</>, <>Fluent French, intermediate English, Fon and Goun (native)</>)}</li>
          </ul>
        </section>
      </main>
      <ContactSection />
    </div>
  );
}
