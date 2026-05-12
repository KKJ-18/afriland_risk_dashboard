/* Generate Tech Tier comparison memo as a Word document.
 * Run:  node gen_memo_docx.js
 * Output: memo_tech_tier_comparison.docx
 */
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, LevelFormat, BorderStyle, ShadingType, WidthType,
} = require('docx');

const FONT = "Calibri";
const RED = "9F1F2F";

const styles = {
  default: { document: { run: { font: FONT, size: 21 } } }, // ~10.5pt
  paragraphStyles: [
    { id: "Title", name: "Title", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 32, bold: true, font: FONT, color: RED },
      paragraph: { spacing: { before: 0, after: 80 }, outlineLevel: 0 } },
    { id: "Subtitle", name: "Subtitle", basedOn: "Normal", next: "Normal",
      run: { size: 22, italics: true, font: FONT, color: "595959" },
      paragraph: { spacing: { before: 0, after: 240 } } },
    { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 24, bold: true, font: FONT, color: RED },
      paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 0 } },
  ],
};

const numbering = {
  config: [
    { reference: "bullets",
      levels: [{ level: 0, format: LevelFormat.BULLET, text: "•",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] },
    { reference: "nums",
      levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] },
  ],
};

const r = (text, opts = {}) => new TextRun({ text, font: FONT, ...opts });
const p = (children, opts = {}) => new Paragraph({
  spacing: { after: 100, line: 280 },
  alignment: AlignmentType.JUSTIFIED,
  ...opts,
  children: Array.isArray(children) ? children : [children],
});
const h = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [r(text)],
});
const bullet = (children) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  spacing: { after: 60 },
  children: Array.isArray(children) ? children : [r(children)],
});
const numbered = (children) => new Paragraph({
  numbering: { reference: "nums", level: 0 },
  spacing: { after: 60 },
  children: Array.isArray(children) ? children : [r(children)],
});

// ---------- Table ----------
const border = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
const borders = { top: border, bottom: border, left: border, right: border };
const TABLE_W = 9360;
const COL_W = [2080, 3640, 3640];

function tcell(text, opts = {}) {
  const { bold = false, fill = null, italics = false } = opts;
  return new TableCell({
    borders,
    width: { size: opts.width || 0, type: WidthType.DXA },
    shading: fill ? { fill, type: ShadingType.CLEAR } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({
      spacing: { after: 0 },
      children: [r(text, { bold, italics, size: 19 })],
    })],
  });
}

const compareTable = new Table({
  width: { size: TABLE_W, type: WidthType.DXA },
  columnWidths: COL_W,
  rows: [
    new TableRow({ tableHeader: true, children: [
      tcell("Axe",                       { bold: true, fill: "F4DCDF", width: COL_W[0] }),
      tcell("Dashboard du prof",         { bold: true, fill: "F4DCDF", width: COL_W[1] }),
      tcell("Mon dashboard Afriland",    { bold: true, fill: "F4DCDF", width: COL_W[2] }),
    ]}),
    ...[
      ["Banque secondaire",   "African Bank of Cameroon (générique)",         "Afriland First Bank (employeur réel)"],
      ["Comparaison",         "JPM vs African Bank",                          "Afriland vs Ecobank vs SG vs Access"],
      ["Stress scenarios",    "2008 GFC, COVID, 2022 rates, asteroid",        "Pétrole 2014, COVID, naira 2023, peg FCFA break, Sahel"],
      ["Réglementation",      "Bâle III / FRTB / Fed SR 11-7",                "+ COBAC R-2010, ANIF Cameroun, BEAC"],
      ["Identité visuelle",   "Sombre Bloomberg-style",                       "Afriland rouge/cream + math view sombre"],
      ["Données benchmark",   "Plausibles mais non sourcées",                 "Sagaci 2025, EcoMatin 2024, BEAC/COBAC"],
      ["Mule-ring narrative", "Générique (FBI 2024, Lloyds UK)",              "Sara Money + agents corresponding"],
    ].map(row => new TableRow({ children: [
      tcell(row[0], { bold: true, width: COL_W[0] }),
      tcell(row[1], { width: COL_W[1] }),
      tcell(row[2], { width: COL_W[2] }),
    ]})),
  ],
});

// ---------- Build ----------
const doc = new Document({
  styles, numbering,
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
      },
    },
    children: [
      new Paragraph({ style: "Title", children: [r("Mémo Tech Tier — Lecture 5")] }),
      new Paragraph({ style: "Subtitle",
        children: [r("Build Your Bank's Dashboard — Afriland First Bank vs dashboard de la Lecture 5")] }),

      // Header lines
      new Paragraph({ spacing: { after: 60 }, children: [
        r("À : ", { bold: true }), r("Pr Jim Liew (JHU Imagine, AI Finance Course)    "),
        r("De : ", { bold: true }), r("Jordan KAMSU-KOM — Afriland First Bank, Yaoundé"),
      ]}),
      new Paragraph({ spacing: { after: 160 }, children: [
        r("Date : ", { bold: true }), r("12 May 2026    "),
        r("Repo : ", { bold: true }),
        r("https://github.com/KKJ-18/afriland_risk_dashboard", { color: "0563C1", underline: {} }),
      ]}),

      // Section 1
      h("1. Ce que présentait le dashboard de la Lecture 5"),
      p(r("Le dashboard du Pr Liew confronte deux institutions : JPMorgan Chase (G-SIB, $4,1 T d'actifs, 60 pays, Bâle III + FRTB) et l'African Bank of Cameroon (Tier-2, $1,8 Md, 8 M clients, BEAC/COBAC, XAF peg EUR). Trois vues : (1) carte side-by-side de 6 risques unitaires, (2) cockpit unifié best-in-class avec carte de fraude D3, détecteur GNN mule-ring et 4 hero metrics, (3) section math en 10 sections numérotées (VaR, CVaR, EWMA, Mahalanobis, GraphSAGE, SR 11-7, etc.). L'identité visuelle est sombre, institutionnelle, lisible.")),

      // Section 2
      h("2. Mon dashboard — Afriland First Bank Risk & Fraud Real-Time"),
      p(r("J'ai retenu le squelette 3-vues (Compare / Cockpit Live / Math) qui me paraît la bonne architecture pédagogique. Quatre éléments ont en revanche été repensés pour coller à la réalité d'une banque CEMAC francophone.")),
      p([
        r("Charte visuelle", { bold: true }),
        r(" — j'abandonne le sombre institutionnel pour la palette Afriland : rouge bordeaux profond (#9F1F2F), cream/blanc cassé (#F8F5EE), accent or (#C9A961). La vue Math reste sombre pour la lisibilité du code et des équations. Layout 4-quadrants façon reporting commercial interne Afriland."),
      ]),
      p([
        r("Substitution du « versus »", { bold: true }),
        r(" — au lieu de comparer JPM à une banque générique, je compare Afriland à trois peers camerounais identifiés par positionnement : Ecobank Cameroun (pan-africain), Société Générale Cameroun (filiale FR, retail premium), Access Bank Cameroun (filiale nigériane récente). Les benchmarks sont alimentés par "),
        r("trois sources publiques", { bold: true }),
        r(" : Sagaci Research 2025 pour la satisfaction (Afriland #1 à +71 %, UBA +51 %, Ecobank +47 %, SG +41 %), EcoMatin 2024 pour les actifs (SCB 1 200, SG 1 100, Afriland 950, BICEC 850, UBA 800 Md FCFA), et BEAC/COBAC 2024–25 pour les parts de marché crédits."),
      ]),
      p([ r("Cinq risques choisis pour leur pertinence CEMAC :", { bold: true }) ]),
      numbered([ r("Mule Ring Expected Loss 24h", { bold: true }),
                 r(" — scoré par GNN GraphSAGE sur le graphe Mobile Money Sara Money (8 M wallets, fenêtre 30 jours)") ]),
      numbered([ r("VaR 1-jour 99 %", { bold: true }), r(" avec EWMA λ = 0,94 — méthode standard RiskMetrics") ]),
      numbered([ r("Créances en souffrance", { bold: true }),
                 r(" — métrique structurellement plus élevée en CEMAC (8,5 % chez Afriland vs ~2 % en G7)") ]),
      numbered([ r("Ratio CET1 COBAC", { bold: true }),
                 r(" — minimum 10,5 % (vs 8 % Bâle III international), buffer typique 3-5 pts") ]),
      numbered([ r("Stress scenarios Mahalanobis", { bold: true }),
                 r(" spécifiquement CEMAC : choc pétrole 2014 (D=2,8), COVID 2020 (D=3,1), crise naira/contagion 2023 (D=2,5), "),
                 r("rupture théorique du peg FCFA-EUR (D=4,7)", { bold: true }), r(", contagion Sahel.") ]),
      p([
        r("Mobile Money en premier plan", { bold: true }),
        r(" — la vue Cockpit affiche un graphe D3 force-directed du sous-graphe le plus suspect détecté sur les 4 dernières heures (12 wallets fortement connectés, cluster Douala-Bonabéri, score GNN 0,94). C'est le pattern Archegos transposé au mobile money que je discutais dans le mémo Exec : « we had no idea these 30 wallets were one operator »."),
      ]),

      // Section 3 with table
      h("3. Ce qui différencie ce dashboard du dashboard du prof"),
      compareTable,

      // Section 4
      h("4. Limites et améliorations identifiées en revue interne"),
      p(r("Trois retours utiles obtenus en revue interne :")),
      bullet([ r("Manque encore l'IRRBB", { bold: true }),
               r(" (risque de taux du banking book) — chez une banque CEMAC avec un actif structurellement long-XAF et un passif court-vue, c'est une exposition matérielle. À ajouter en V2.") ]),
      bullet([ r("Pas de drill-down par agent corresponding", { bold: true }),
               r(" — la gouvernance fraude Sara Money exige de pouvoir descendre au niveau agent ; la V2 inclura une 4ᵉ vue Operations avec drill-down.") ]),
      bullet([ r("Validation indépendante du GNN", { bold: true }),
               r(" — le score affiché est synthétique. Sur du réel, il faut un holdout mensuel et un comité de challenge SR 11-7 § III (3 personnes hors équipe dev).") ]),

      // Section 5
      h("5. Ce que ce dashboard prouve"),
      p(r("Trois choses : (1) le triptyque Compare / Cockpit / Math du prof est généralisable à n'importe quelle banque sans perte de clarté ; (2) la valeur ajoutée naît du choix des risques affichés — un dashboard CEMAC sans le peg FCFA-EUR et sans Sara Money serait un dashboard américain mal traduit ; (3) le pattern « la donnée était là, le dashboard manquait » (Knight, Archegos, SVB) s'applique tel quel à Afriland — la donnée mule-ring existe dans nos systèmes Mobile Money mais elle vit dans quatre silos différents.")),

      new Paragraph({
        spacing: { before: 200 },
        border: { top: { style: BorderStyle.SINGLE, size: 6, color: "9F1F2F", space: 6 } },
        children: [r("— Jordan KAMSU-KOM, Banking Innovation Engineer · Afriland First Bank · 12 May 2026", { italics: true, size: 18, color: "595959" })],
      }),
    ],
  }],
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("memo_tech_tier_comparison.docx", buf);
  console.log("memo_tech_tier_comparison.docx written");
});
