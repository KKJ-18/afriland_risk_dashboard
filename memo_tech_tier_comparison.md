# MÉMO TECH TIER — Lecture 5

**À :** Pr Jim Liew (JHU Imagine, *AI Finance Course*)
**De :** Jordan KAMSU-KOM — Afriland First Bank, Yaoundé
**Objet :** *Build Your Bank's Dashboard* — livrable Tech Tier, comparaison avec le dashboard présenté en Lecture 5
**Date :** 12 May 2026
**Repo :** *(à compléter après push)* `https://github.com/KKJ-18/afriland_risk_dashboard`

---

## 1. Ce que présentait le dashboard de la Lecture 5

Le dashboard du Pr Liew confronte deux institutions : **JPMorgan Chase** (G-SIB, $4,1 T d'actifs, 60 pays, Bâle III + FRTB) et l'**African Bank of Cameroon** (Tier-2, $1,8 Md, 8 M clients, BEAC/COBAC, XAF peg EUR). Trois vues : (1) carte side-by-side de 6 risques unitaires, (2) cockpit unifié *best-in-class* avec carte de fraude D3, détecteur GNN mule-ring et 4 hero metrics, (3) section *math* en 10 sections numérotées (VaR, CVaR, EWMA, Mahalanobis, GraphSAGE, SR 11-7, etc.). L'identité visuelle est sombre, institutionnelle, lisible.

## 2. Mon dashboard — *Afriland First Bank Risk &amp; Fraud Real-Time*

J'ai retenu le **squelette 3-vues** (Compare / Cockpit Live / Math) qui me paraît la bonne architecture pédagogique. Quatre éléments ont en revanche été repensés pour coller à la **réalité d'une banque CEMAC francophone**.

**Charte visuelle** — j'abandonne le sombre institutionnel pour la palette Afriland : rouge bordeaux profond (`#9F1F2F`), cream/blanc cassé (`#F8F5EE`), accent or (`#C9A961`). La vue Math reste sombre pour la lisibilité du code et des équations. Layout 4-quadrants façon reporting commercial interne Afriland.

**Substitution du « versus »** — au lieu de comparer JPM à une banque générique, je compare **Afriland à trois peers camerounais identifiés par positionnement** : Ecobank Cameroun (pan-africain), Société Générale Cameroun (filiale FR, retail premium), Access Bank Cameroun (filiale nigériane récente). Les benchmarks sont alimentés par **trois sources publiques** : Sagaci Research 2025 pour la satisfaction (Afriland #1 à +71 %, UBA +51 %, Ecobank +47 %, SG +41 %), EcoMatin 2024 pour les actifs (SCB 1 200, SG 1 100, Afriland 950, BICEC 850, UBA 800 Md FCFA), et BEAC/COBAC 2024–25 pour les parts de marché crédits.

**Cinq risques choisis pour leur pertinence CEMAC** :
1. **Mule Ring Expected Loss 24h** — scoré par GNN GraphSAGE sur le graphe Mobile Money Sara Money (8 M wallets, fenêtre 30 jours)
2. **VaR 1-jour 99 %** avec EWMA λ = 0,94 — méthode standard RiskMetrics
3. **Créances en souffrance** — métrique structurellement plus élevée en CEMAC (8,5 % chez Afriland vs ~2 % en G7)
4. **Ratio CET1 COBAC** — minimum 10,5 % (vs 8 % Bâle III international), buffer typique 3-5 pts
5. **Stress scenarios Mahalanobis** spécifiquement CEMAC : choc pétrole 2014 (D=2,8), COVID 2020 (D=3,1), crise naira/contagion 2023 (D=2,5), **rupture théorique du peg FCFA-EUR (D=4,7)**, contagion Sahel.

**Mobile Money en premier plan** — la vue Cockpit affiche un graphe D3 force-directed du sous-graphe le plus suspect détecté sur les 4 dernières heures (12 wallets fortement connectés, cluster Douala-Bonabéri, score GNN 0,94). C'est le pattern Archegos transposé au mobile money que je discutais dans le mémo Exec — *« we had no idea these 30 wallets were one operator »*. La structure visuelle du graphe rend immédiatement intuitif que les nœuds rouges, normaux pris individuellement, forment un anneau lisible en deux sauts.

## 3. Ce qui différencie ce dashboard du dashboard du prof

| Axe | Dashboard du prof | Mon dashboard |
|---|---|---|
| Banque secondaire | African Bank of Cameroon (générique) | Afriland First Bank (employeur réel) |
| Comparaison | JPM vs African Bank | Afriland vs Ecobank vs SG vs Access |
| Stress scenarios | 2008 GFC, COVID, 2022 rates, asteroid | Pétrole 2014, COVID, naira 2023, **peg FCFA break**, Sahel |
| Réglementation | Bâle III / FRTB / Fed SR 11-7 | + COBAC R-2010, ANIF Cameroun, BEAC |
| Identité visuelle | Sombre Bloomberg-style | Afriland rouge/cream + math view sombre |
| Données benchmark | Plausibles mais non-sourcées | Sagaci 2025, EcoMatin 2024, BEAC/COBAC |
| Mule-ring narrative | Générique (FBI 2024, Lloyds UK) | Adresse Sara Money + agents corresponding |

## 4. Limites et améliorations identifiées en revue interne

Trois retours utiles obtenus en revue interne :

- **Manque encore l'IRRBB** (risque de taux du banking book) — chez une banque CEMAC avec un actif structurellement long-XAF et un passif court-vue, c'est une exposition matérielle. À ajouter en V2.
- **Pas de drill-down par agent corresponding** — la gouvernance fraude Sara Money exige de pouvoir descendre au niveau agent ; la V2 inclura une 4ᵉ vue *Operations* avec drill-down.
- **Validation indépendante du GNN** — le score affiché est synthétique. Sur du réel, il faut un *holdout* mensuel et un comité de challenge SR 11-7 § III (3 personnes hors équipe dev).

## 5. Ce que ce dashboard prouve

Trois choses : (1) le triptyque *Compare / Cockpit / Math* du prof est généralisable à n'importe quelle banque sans perte de clarté ; (2) la valeur ajoutée naît du choix des risques affichés — un dashboard CEMAC sans le peg FCFA-EUR et sans Sara Money serait un dashboard américain mal traduit ; (3) le pattern *« la donnée était là, le dashboard manquait »* (Knight, Archegos, SVB) s'applique tel quel à Afriland — la donnée mule-ring existe dans nos systèmes Mobile Money mais elle vit dans quatre silos différents.

— *Jordan KAMSU-KOM, Banking Innovation Engineer · Afriland First Bank · 12 May 2026*
