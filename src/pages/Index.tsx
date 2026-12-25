import { useEffect, useState } from "react";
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

const lien = "underline underline-offset-4 decoration-2 decoration-[#f5b82e]";
const titre = "text-4xl md:text-5xl font-extrabold tracking-tight mb-8";
const bouton = "rounded-full border-2 border-white/40 px-3 py-1 hover:bg-white hover:text-[#1c2a6b] transition-colors";
const cadre = "mx-auto max-w-5xl px-5";
const teintes = ["bg-[#d9482b] text-white", "bg-[#17654a] text-white", "bg-[#f5b82e] text-[#151a33]", "bg-[#1c2a6b] text-white"];

const nom = "Finagnon Yves Godonou";
const code = `# Version simplifiée, à titre d’illustration
import pandas as pd
prix = pd.read_csv("mais_benin.csv")
saison = analyser(prix, fenetre=12)
saison.idxmax()   # mai : +10.8 %
saison.idxmin()   # novembre : -13.8 %`;

function Tape({ texte, vitesse, delai = 0 }: { texte: string; vitesse: number; delai?: number }) {
  const fixe = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(fixe ? texte.length : 0);
  useEffect(() => {
    if (fixe) return;
    let id: number;
    const depart = window.setTimeout(() => {
      id = window.setInterval(() => setN((x) => Math.min(x + 1, texte.length)), vitesse);
    }, delai);
    return () => { clearTimeout(depart); clearInterval(id); };
  }, [texte, vitesse, delai, fixe]);
  return (
    <span className="grid" aria-label={texte}>
      <span className="invisible col-start-1 row-start-1" aria-hidden>{texte}▍</span>
      <span className="col-start-1 row-start-1" aria-hidden>{texte.slice(0, n)}<span className="curseur text-[#f5b82e]">▍</span></span>
    </span>
  );
}

export default function Index() {
  const { language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [choix, setChoix] = useState(4);
  function L<T>(fr: T, en: T) { return language === "fr" ? fr : en; }
  const sombre = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("vu")), { threshold: 0.12 });
    document.querySelectorAll(".rv").forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, []);
  const parcours = [
    ["2026", L("Master en Économétrie et Statistique Appliquée", "Master’s in Applied Econometrics and Statistics"), L("FASEG-UAC, 1er semestre en cours", "FASEG-UAC, first semester in progress")],
    ["2024", L("Développeur mobile Flutter et FlutterFlow", "Flutter and FlutterFlow mobile developer"), L("Freelance, jusqu’à aujourd’hui. Formation DCLIC (2024 – 2025)", "Freelance, to date. DCLIC programme (2024 – 2025)")],
    ["2022", L("Conseiller relation client à distance", "Remote customer service advisor"), L("Média Contact Bénin, campagne MTN, jusqu’en 2025", "Média Contact Bénin, MTN campaign, until 2025")],
    ["2021", L("Rédacteur web et photographe", "Web writer and photographer"), L("Global Sports Management, jusqu’en 2023", "Global Sports Management, until 2023")],
    ["2017", L("Licence Professionnelle en Économie", "Professional Bachelor’s in Economics"), "FASEG-UAC, 2017 – 2020"],
  ];
  return (
    <div className="page min-h-screen overflow-x-clip bg-[#fbfbf7] text-[#151a33] dark:bg-[#0e1226] dark:text-[#eef0fa]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap');
        html{scroll-behavior:smooth}
        .page{font-family:'Bricolage Grotesque',system-ui,sans-serif}
        @keyframes grain{from{opacity:0;transform:scale(0)}}
        .grain{animation:grain .35s cubic-bezier(.3,1.6,.5,1) backwards}
        .curseur{animation:clignote 1s steps(1) infinite}
        @keyframes clignote{50%{opacity:0}}
        .rv{opacity:0;transform:translateY(40px);transition:opacity .8s,transform .8s}
        .rv.vu{opacity:1;transform:none}
        .rv:not(.vu) .grain{animation-play-state:paused}
        @keyframes flotte{50%{transform:translateY(-12px)}}
        .flotte{animation:flotte 6s ease-in-out infinite}
        @keyframes defile{to{transform:translateX(-50%)}}
        .defile{animation:defile 25s linear infinite}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.grain,.curseur,.flotte,.defile{animation:none}.rv{opacity:1;transform:none;transition:none}}
      `}</style>

      <div className="bg-[#1c2a6b] text-white">
        <div className={cadre}>
          <nav className="flex flex-wrap items-center gap-5 py-6">
            <a href="#agrovoix">{L("Étude de cas", "Case study")}</a>
            <a href="#projets">{L("Projets", "Projects")}</a>
            <a href="#contact">Contact</a>
            <span className="ml-auto flex gap-2">
              <button className={bouton} onClick={() => setLanguage(language === "fr" ? "en" : "fr")} aria-label={L("Passer en anglais", "Switch to French")}>{L("EN", "FR")}</button>
              <button className={bouton} onClick={() => setTheme(sombre ? "light" : "dark")} aria-label={sombre ? L("Mode clair", "Light mode") : L("Mode sombre", "Dark mode")}>
                {sombre ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </span>
          </nav>
          <header className="grid md:grid-cols-[1fr_auto] gap-10 items-end pt-8">
            <div className="pb-14">
              <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.95] tracking-tight mb-6"><Tape texte={nom} vitesse={90} /></h1>
              <p className="text-xl md:text-2xl max-w-xl mb-8">{L("Data analyst et économiste. Je fais parler les prix des marchés béninois, et je construis des applications mobiles.", "Data analyst and economist. I make sense of Benin’s market prices, and I build mobile apps.")}</p>
              <pre className="mb-8 max-w-xl overflow-x-auto rounded-2xl bg-[#0b1030] p-5 text-sm leading-relaxed text-[#cfe3ff] shadow-2xl" style={{ fontFamily: "ui-monospace, monospace" }}><Tape texte={code} vitesse={35} delai={2200} /></pre>
              <div className="flex flex-wrap gap-3 font-bold">
                <a className="rounded-full bg-[#f5b82e] text-[#151a33] px-6 py-3 hover:bg-white transition-colors" href="/CV_Yves_GODONOU.pdf" download>{L("Télécharger mon CV", "Download my CV (French)")}</a>
                <a className="rounded-full border-2 border-white px-6 py-3 hover:bg-white hover:text-[#1c2a6b] transition-colors" href="#contact">{L("M’écrire", "Get in touch")}</a>
              </div>
            </div>
            <img src={photo} alt={L("Portrait de Finagnon Yves Godonou", "Portrait of Finagnon Yves Godonou")} className="justify-self-center w-64 h-80 md:w-72 md:h-96 object-cover rounded-t-full border-[10px] border-b-0 border-[#f5b82e]" />
          </header>
        </div>
      </div>

      <div className="overflow-hidden whitespace-nowrap bg-[#f5b82e] py-3 text-xl font-extrabold text-[#151a33]" aria-hidden>
        <div className="defile inline-block">{"Python ● SQL ● Économétrie ● Statistique ● Excel ● Git ● Flutter ● Firebase ● ".repeat(6)}</div>
      </div>

      <section id="agrovoix" className="bg-[#151a33] text-white py-16">
        <div className={cadre + " rv"}>
          <h2 className={titre}>{L("Au Bénin, quand le maïs est-il cher ?", "In Benin, when is maize expensive?")}</h2>
          <p className="max-w-2xl mb-6 text-lg">{L("AgroVoix, analyse en cours : 50 marchés, 81 mois (février 2020 à octobre 2026). Touchez un mois.", "AgroVoix, ongoing analysis: 50 markets, 81 months (February 2020 to October 2026). Tap a month.")}</p>
          <p className="text-3xl md:text-5xl font-extrabold text-[#f5b82e]" aria-live="polite">{moisNoms[language][choix]} {mais[choix] > 0 ? "+" : ""}{mais[choix].toLocaleString(language)} %</p>
          <figure className="mt-6">
            <div className="grid grid-cols-12 gap-1 md:gap-3">
              {mais.map((v, i) => (
                <button key={i} className={`rounded-full py-2 transition-colors ${i === choix ? "bg-white/15" : ""}`} onClick={() => setChoix(i)} onMouseEnter={() => setChoix(i)} onFocus={() => setChoix(i)} aria-label={`${moisNoms[language][i]} ${v} %`}>
                  {[1, -1].map((sens) => (
                    <span key={sens} className={`flex h-[168px] items-center gap-[2px] ${sens > 0 ? "flex-col-reverse border-b border-white/50 pb-1" : "flex-col pt-1"}`}>
                      {Array.from({ length: v * sens > 0 ? Math.max(1, Math.round(Math.abs(v))) : 0 }, (_, k) => (
                        <span key={k} className={`grain block w-full max-w-[26px] h-[9px] shrink-0 rounded-full ${sens > 0 ? "bg-[#f5b82e]" : "bg-[#8fa0e8]"}`} style={{ animationDelay: i * 50 + k * 30 + "ms" }} />
                      ))}
                    </span>
                  ))}
                  <span className="block">{moisNoms[language][i][0]}</span>
                </button>
              ))}
            </div>
            <figcaption className="mt-6 text-sm text-white/75 max-w-2xl">
              {L("Un grain vaut environ 1 point d’écart à la moyenne mobile sur 12 mois (prix médian national). Source : Banque mondiale,", "One kernel is about 1 point of deviation from the 12-month moving average (national median price). Source: World Bank,")} <a className={lien} href="https://microdata.worldbank.org/catalog/8636">Real Time Food Prices, Bénin</a> (B. P. J. Andrée). {L("Une partie des prix est estimée par modèle.", "Some prices are model estimates.")}
            </figcaption>
          </figure>
          <p className="mt-6 text-lg">{L("Ensuite : prévision des prix et service vocal en fon.", "Next: price forecasting and a voice service in Fon.")} <a className={lien} href={gh + "agrovoix-benin"}>{L("Voir le code", "View the code")}</a></p>
        </div>
      </section>

      <section id="projets" className={cadre + " rv py-16"}>
        <h2 className={titre}>{L("Ce que j’ai construit", "What I’ve built")}</h2>
        <div className="grid md:grid-cols-5 gap-4">
          {projets.map(([fr, en, tfr, ten, depot], i) => (
            <a key={depot} href={gh + depot} className={`${teintes[i]} ${i === 0 || i === 3 ? "md:col-span-3" : "md:col-span-2"} flex min-h-[13rem] flex-col justify-end p-7 rounded-3xl hover:rounded-tr-[5rem] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300`}>
              <h3 className="text-2xl md:text-3xl font-extrabold mb-2">{L(fr, en)}</h3>
              <p>{L(tfr, ten)}</p>
            </a>
          ))}
        </div>
      </section>

      <section className={cadre + " rv pb-16"}>
        <h2 className={titre}>{L("Mon parcours", "My path")}</h2>
        <ol className="mb-14">
          {parcours.map(([an, t, d]) => (
            <li key={an} className="grid grid-cols-[5rem_1fr] md:grid-cols-[9rem_1fr] gap-4 border-t-2 border-current/10 py-5">
              <span className="text-2xl md:text-4xl font-extrabold text-[#d9482b]">{an}</span>
              <div><h3 className="text-xl font-bold">{t}</h3><p>{d}</p></div>
            </li>
          ))}
        </ol>
        <div className="grid md:grid-cols-2 gap-10 text-lg">
          <div>
            <h3 className="text-2xl font-extrabold mb-3">{L("Certifications", "Certifications")}</h3>
            <p className="mb-2"><a className={lien} href="https://www.credly.com/badges/f1836e98-b63c-4146-a99f-4bb4e96672ca">Applied Data Science Lab, WorldQuant University</a> {L("(huit projets)", "(eight projects)")}</p>
            <p className="mb-2">{L("Analyse de données, FORCE-N", "Data analysis, FORCE-N")}</p>
            <p className="mb-2">{L("École d’été sur l’IA, Fondation Vallet, Bénin Excellence et PNUD (2026)", "AI Summer School, Vallet Foundation, Bénin Excellence and UNDP (2026)")}</p>
            <p>{L("Assistant suivi et évaluation, D’croch / ABED Academy", "Monitoring and evaluation assistant, D’croch / ABED Academy")}</p>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold mb-3">{L("Outils et langues", "Tools and languages")}</h3>
            <p className="mb-2">Python, SQL, NoSQL, Excel, Git, Flutter, Firebase</p>
            <p>{L("Français courant, anglais intermédiaire, fon et goun (langues maternelles)", "Fluent French, intermediate English, Fon and Goun (native)")}</p>
          </div>
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
