import photo from "@/assets/profile-photo.jpg";
import { ContactSection } from "@/components/sections/ContactSection";

// Maïs : écart moyen (%) à la moyenne mobile sur 12 mois, janvier à décembre
const mais = [-1.6,0.4,3.4,8.6,10.8,9.3,7.5,4.3,-5.0,-12.6,-13.8,-6.8];
const mois = "JFMAMJJASOND";
const gh = "https://github.com/yvesco75/";

const projets = [
  ["Prédiction du diabète", "Comparaison de trois modèles de classification (arbre, forêt aléatoire, XGBoost) en Python.", "Diab-te_Pr-dictions"],
  ["Gestion de trésorerie", "Application Python de suivi des flux, du budget et de prévision du solde.", "tresorerie--gestion"],
  ["Simulateur financier", "Outil interactif de simulation avec Streamlit et Plotly.", "simulateur-financier"],
  ["DCLIC-Pay", "Application mobile Flutter de paiement et de transfert.", "DCLIC-Pay"],
];

const lien = "underline underline-offset-4 text-[#0f5e66] dark:text-[#6fc3cc]";
const titre = "text-2xl font-bold mb-4";

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "Georgia, serif" }}>
      <main className="mx-auto max-w-3xl px-5">
        <nav className="flex flex-wrap gap-5 py-6 text-sm">
          <a href="#agrovoix">Étude de cas</a><a href="#projets">Projets</a><a href="#contact">Contact</a>
          <a className={lien} href="/CV_Yves_GODONOU.pdf" download>Télécharger mon CV</a>
        </nav>

        <header className="py-12">
          <img src={photo} alt="Portrait de Finagnon Yves Godonou" className="w-28 h-28 rounded-full object-cover mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Finagnon Yves Godonou</h1>
          <p className="text-xl mb-2">Data analyst, en master d’Économétrie et Statistique Appliquée.</p>
          <p className="text-muted-foreground">Économiste de formation, à Abomey-Calavi. J’étudie les prix des marchés béninois avec Python, et je développe aussi des applications mobiles.</p>
        </header>

        <section id="agrovoix" className="border-t border-border py-12">
          <h2 className={titre}>AgroVoix : quand le maïs est-il cher au Bénin ?</h2>
          <p className="mb-6">Analyse en cours sur 50 marchés et 81 mois (février 2020 à octobre 2026). En moyenne, le maïs culmine en mai (+10,8 %) et atteint son niveau le plus bas en novembre (−13,8 %).</p>
          <figure>
            <div className="grid grid-cols-12 gap-1 h-48" role="img" aria-label="Saisonnalité du prix du maïs : pic en mai, creux en novembre">
              {mais.map((v, i) => (
                <div key={i} className="relative" title={v + " %"}>
                  <div className="absolute inset-x-0 bg-[#0f5e66] dark:bg-[#6fc3cc]"
                    style={{ height: Math.abs(v) / 28 * 100 + "%", [v >= 0 ? "bottom" : "top"]: "50%" }} />
                  <span className="absolute -bottom-5 inset-x-0 text-center text-xs">{mois[i]}</span>
                </div>
              ))}
            </div>
            <figcaption className="mt-8 text-sm text-muted-foreground">
              Écart à la moyenne mobile sur 12 mois, prix médian national. Source : Banque mondiale, <a className={lien} href="https://microdata.worldbank.org/catalog/8636">Real Time Food Prices, Bénin</a> (B. P. J. Andrée). Une partie des prix est estimée par modèle.
            </figcaption>
          </figure>
          <p className="mt-6">Ensuite : prévision des prix et prototype de service vocal en fon. <a className={lien} href={gh + "agrovoix-benin"}>Voir le code</a></p>
        </section>

        <section id="projets" className="border-t border-border py-12">
          <h2 className={titre}>Autres projets</h2>
          {projets.map(([nom, texte, depot]) => (
            <article key={depot} className="mb-6">
              <h3 className="font-bold"><a className={lien} href={gh + depot}>{nom}</a></h3>
              <p>{texte}</p>
            </article>
          ))}
        </section>

        <section className="border-t border-border py-12">
          <h2 className={titre}>Formation</h2>
          <ul className="mb-10 space-y-2">
            <li><b>Master en Économétrie et Statistique Appliquée</b>, FASEG-UAC (en cours, 1er semestre, 2026)</li>
            <li>Développeur Mobile Junior, programme DCLIC (2024 – 2025)</li>
            <li>Licence Professionnelle en Économie, FASEG-UAC (2017 – 2020)</li>
          </ul>
          <h2 className={titre}>Expérience</h2>
          <ul className="mb-10 space-y-2">
            <li><b>Développeur mobile Flutter et FlutterFlow</b>, freelance (2024 – présent)</li>
            <li><b>Conseiller relation client à distance</b>, Média Contact Bénin, campagne MTN (2022 – 2025)</li>
            <li><b>Rédacteur web et photographe</b>, Global Sports Management (2021 – 2023)</li>
          </ul>
          <h2 className={titre}>Certifications</h2>
          <ul className="mb-10 space-y-2">
            <li><a className={lien} href="https://www.credly.com/badges/f1836e98-b63c-4146-a99f-4bb4e96672ca">Applied Data Science Lab, WorldQuant University</a> (huit projets)</li>
            <li>Analyse de données, FORCE-N</li>
            <li>École d’été sur l’IA, Fondation Vallet, Bénin Excellence et PNUD (2026)</li>
            <li>Assistant suivi et évaluation, D’croch / ABED Academy</li>
          </ul>
          <h2 className={titre}>Compétences et langues</h2>
          <ul className="mb-10 space-y-2">
            <li>Python, SQL et NoSQL, Excel, Git, Flutter, Firebase</li>
            <li>Français courant, anglais intermédiaire, fon et goun (langues maternelles)</li>
          </ul>
        </section>
      </main>
      <ContactSection />
    </div>
  );
}
