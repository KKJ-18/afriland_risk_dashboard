# Afriland Risk Dashboard — Real-time Risk &amp; Fraud

> **Cours :** *The Future of AI for Finance and Accounting — Imagine* (Johns Hopkins University)
> **Lecture 5 :** Real-time Risk &amp; Fraud — Pr Jim Liew
> **Auteur :** Jordan KAMSU-KOM — Afriland First Bank, Yaoundé
> **Tier :** Technical (« Build Your Bank's Dashboard »)

Dashboard temps réel de risque &amp; fraude pour **Afriland First Bank** (Cameroun, CEMAC), construit dans le cadre du devoir Tier 2 de la Lecture 5. Single-file HTML, données 100 % synthétiques mais ancrées sur des benchmarks publics camerounais (Sagaci Research 2025, EcoMatin 2024, BEAC/COBAC 2024-25).

## Comment regarder

```bash
# Cloner et ouvrir
git clone https://github.com/KKJ-18/afriland_risk_dashboard
cd afriland_risk_dashboard
# Ouvrir index.html dans Chrome/Edge/Firefox
start index.html   # Windows
xdg-open index.html  # Linux
open index.html      # macOS
```

Aucune dépendance NPM, aucun back-end. Chart.js et D3 sont chargés en CDN.

## Les trois vues

| # | Vue | Contenu |
|---|---|---|
| 1 | **Positionnement** | 4-quadrant style reporting interne Afriland. KPIs risque + benchmark vs Ecobank/SG/Access + stress Mahalanobis (peg FCFA, pétrole 2014, COVID, naira 2023, Sahel) + canaux fraude (Sara Money, SIM-swap, Agency, GNN) |
| 2 | **Cockpit Live** | 4 hero metrics animées · graphe D3 force-directed du sous-graphe mule-ring scoré par le GNN · flux d'alertes synthétiques à 1 Hz · bell curve VaR/CVaR |
| 3 | **Math** | 10 sections numérotées : VaR (3 méthodes), CVaR/ES, EWMA λ=0,94, Mahalanobis, GraphSAGE pour mule rings, Bâle III / FRTB / COBAC, SR 11-7 révisée 2026, copilot pattern, design des données synthétiques, reproductibilité |

## Choix de design — pourquoi cette banque, ces risques, cette palette

**Banque** : Afriland First Bank (mon employeur réel, ~950 Md FCFA d'actifs, #1 Sagaci satisfaction client 2025 à +71 %). Le dashboard n'utilise aucune donnée client ou réglementaire interne — uniquement des fourchettes publiques calibrées.

**5 risques affichés** sélectionnés pour leur pertinence CEMAC :

1. **Mule Ring Expected Loss 24h** — GNN GraphSAGE sur Sara Money
2. **VaR 1J 99 %** — variance-covariance + EWMA λ = 0,94 (RiskMetrics)
3. **Créances en souffrance** — structurellement élevé en CEMAC (8,5 %)
4. **Ratio CET1 COBAC** — minimum 10,5 % (vs 8 % Bâle III international)
5. **Stress scenarios Mahalanobis** — choc pétrole 2014, COVID 2020, naira 2023, *rupture théorique peg FCFA-EUR*, contagion Sahel

**Palette** : rouge bordeaux `#9F1F2F` + cream `#F8F5EE` + accent or `#C9A961`, inspirée de l'identité visuelle Afriland. Vue Math en sombre institutionnel pour la lisibilité du code.

## Comparaison à 4 banques camerounaises

| Banque | Marque | Positionnement | Satisfaction (Sagaci 2025) |
|---|---|---|---|
| **Afriland** | Rouge bordeaux | Tier-1 CEMAC, leader satisfaction, Sara Money + Agency Banking | **+71 %** (#1) |
| Ecobank Cameroun | Bleu royal | Filiale pan-africaine ETI, 33 pays | +47 % |
| Société Générale Cameroun | Rouge + noir | Filiale SG France, retail premium + corporate | +41 % |
| Access Bank Cameroun | Orange | Filiale nigériane, *« more than banking »* | n.d. (nouvel entrant) |

## Sources publiques utilisées pour les benchmarks

- **Sagaci Research 2025** — score net satisfaction client : <https://sagaciresearch.com/fr/meilleures-banques-cameroun/>
- **EcoMatin 2024** — classement actifs banques camerounaises : <https://ecomatin.net/classements/classement-2024-des-banques-camerounaises>
- **BEAC / COBAC 2024-25** — parts de marché crédits : Agence Ecofin (mars 2025)
- **Lecture 5 — Pr Jim Liew, JHU Imagine** — VaR, CVaR, GraphSAGE, SR 11-7

## Disclaimer

Ce dashboard est un **livrable pédagogique** dans le cadre d'un cursus universitaire. Il n'engage **ni Afriland First Bank ni aucun de ses partenaires**. Aucune donnée client, transactionnelle ou réglementaire interne n'a été utilisée ; toutes les figures de risque sont synthétiques et clairement étiquetées comme telles dans le dashboard.

## Contenu du repo

| Fichier | Rôle |
|---|---|
| `index.html` | Dashboard (single-file, 1144 lignes) |
| `prompt_design_log.md` | Capture de la conversation prompt-engineering (étape 1 de la consigne) |
| `memo_tech_tier_comparison.{md,docx,pdf}` | Mémo 1-2 pages comparant à celui de la Lecture 5 |
| `gen_memo_docx.js` | Générateur Word du mémo (Node + `docx`) |
| `package.json` | Dépendance Node `docx` pour régénérer le mémo Word |
| `README.md` | Ce fichier |
| `.gitignore` · `LICENSE` | Méta |

## Crédits

Structure inspirée du dashboard du Pr Jim Liew (Lecture 5, JHU Imagine). Identité visuelle inspirée de la marque Afriland First Bank. Architecture GraphSAGE : Hamilton, Ying, Leskovec — *« Inductive Representation Learning on Large Graphs »*, NeurIPS 2017.

— *Jordan KAMSU-KOM, Banking Innovation Engineer · Yaoundé · May 2026*
