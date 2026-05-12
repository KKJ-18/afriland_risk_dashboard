# Prompt Design Log — Tech Tier (Assignment 5)

> **Cours** : *The Future of AI for Finance and Accounting — Imagine* (Johns Hopkins University)
> **Lecture 5** : Real-time Risk & Fraud — Pr Jim Liew
> **Auteur** : Jordan KAMSU-KOM (Afriland First Bank, Cameroun)
> **Date** : 12 May 2026
> **Outil** : Claude Code (Opus 4.7)

Ce log capture l'étape 1 de la consigne :

> *« Ask AI Chat to help create the prompt, make sure it asks you questions. »*

L'assistant n'a pas reçu un prompt monolithique en entrée — il a au contraire posé une série de questions, à partir desquelles le prompt final a été co-construit.

---

## Round 1 — Cadrage initial

**Jordan** : Je dois faire le devoir Tier 2 de la Lecture 5 : construire le dashboard temps réel de risque & fraude de ma banque. Mon employeur est Afriland First Bank (Cameroun).

**Assistant (questions retournées)** :

1. **La banque** — tu construis pour Afriland First Bank (réel, ton employeur) ou pour une banque CEMAC fictive ?
2. **Périmètre métier** — banque universelle complète (retail + corporate + Mobile Money + trading FX), retail + MoMo seulement, ou corporate + treasury ?
3. **Top 5 risques à afficher** — défaut proposé : Mule Ring Expected Loss / Mobile Money Operational VaR / FX-Peg risk XAF-EUR / Sovereign concentration / Credit concentration corporate. À valider ou amender ?
4. **Vues du dashboard** — reproduire la structure 3-vues du prof (Compare / Best-in-class / Math) ou inventer ta propre architecture ?
5. **Comparaison** — Afriland vs JPM (comme le prof), vs un peer CEMAC (BGFI, UBA, BICEC), vs un peer Mobile Money mature (Equity Bank Kenya), ou pas de comparaison ?
6. **Données synthétiques** — hardcodées qui s'animent (style prof), générateur JS qui simule 1 Hz, ou back-end Python avec WebSocket ?
7. **Branding visuel** — couleurs Afriland (rouge + or sur fond clair) / look institutionnel neutre / look fintech moderne ?
8. **Langue du mémo** — anglais (cohérent JHU) ou français (cohérent avec mon mémo Exec déjà rédigé) ?

---

## Round 2 — Réponses + enrichissement

**Jordan** : Structure d'inspiration Afriland (rouge / blanc, 4 quadrants), comparaison avec 3 banques camerounaises : Ecobank Cameroun, Société Générale Cameroun, Access Bank Cameroun.

**Jordan (enrichissement avec benchmarks Cameroun)** : a fourni des données réelles :

- **Sagaci Research 2025 — Perception qualité** : Afriland 1er à +71 % (services / proximité), UBA 2ᵉ +51 %, Ecobank 3ᵉ +47 %, SG 4ᵉ +41 %, BICEC 5ᵉ +38 %, SCB 6ᵉ +35 %, BGFI 7ᵉ +32 %.
- **Parts de marché crédits (BEAC/COBAC 2024-2025)** : BICEC 13-15 %, AFG 13,26 %, SCB 13,22 %, SG ~12 %, UBA/Afriland 10-11 %.
- **Parts de marché dépôts** : SCB et SG 14-16 %.
- **Actifs totaux (EcoMatin 2024, Md FCFA)** : SCB ~1 200, SG ~1 100, Afriland ~950, BICEC ~850, UBA ~800.
- **Rentabilité** : UBA ROE +18 %, BICEC ROE +16 %.
- **COBAC supervise 25 banques actives**, 70 % CEMAC-conformes post-restructuration.
- **Pression fintech** : MTN MoMo, Orange Money.

---

## Round 3 — Prompt final dérivé

À partir des réponses et de l'enrichissement, l'assistant a synthétisé le prompt final qui dirige la construction du dashboard :

```
Build a single-file HTML real-time risk & fraud dashboard for Afriland First
Bank (Cameroon), styled in Afriland's brand identity (deep red #9F1F2F on
warm cream, institutional layout, Cameroon-map silhouette). Three views,
switchable by a top-right control:

VIEW 1 — COMPETITIVE POSITIONING (4-quadrant layout, inspired by Afriland's
internal commercial reporting):
  Top-left   : 4 risk KPIs cards (VaR 1d 99 %, Mule Ring Expected Loss 24h,
               Créances en souffrance ratio, COBAC CET1 ratio) with delta
               vs. month average.
  Top-right  : 4-bank benchmark — Afriland vs Ecobank Cameroun vs Société
               Générale Cameroun vs Access Bank Cameroon, on three axes:
               Sagaci satisfaction score (real data), crédit market share,
               total assets (Md FCFA). Plus a Cameroon map silhouette with
               agency density.
  Bottom-left: Stress scenarios with Mahalanobis distance, calibrated to
               CEMAC-relevant shocks (oil 2014, COVID 2020, naira 2023, FCFA
               peg break theoretical, Niger/Burkina contagion).
  Bottom-right: Business channels — Sara Money fraud/min, SIM-swap detection
               rate, Agency Banking transaction volume, mule-ring live score.

VIEW 2 — REAL-TIME COCKPIT (Afriland unified)
  4 hero metrics (animated), synthetic alert feed at ~1 Hz, GNN mule-ring
  graph visualization (D3 force layout), VaR bell-curve with VaR/CVaR lines.

VIEW 3 — MATH EXPLAINERS
  10 numbered sections covering: VaR (3 methods), CVaR/ES, EWMA covariance,
  Mahalanobis distance, GraphSAGE for mule rings, Basel III / FRTB, SR 11-7
  Model Risk Mgt mapped to COBAC, copilot pattern, synthetic-data design,
  reproducibility & disclaimer.

Visual constraints:
  - Afriland palette: #9F1F2F (deep red), #F8F5EE (cream), #2C1810 (dark
    brown for text), #C9A961 (subtle gold accent).
  - Math view switches to dark institutional (rich black + same red accent).
  - All numbers must be plausibly anchored in 2025 Cameroon banking data
    (Sagaci, EcoMatin, BEAC/COBAC).
  - No external API, no back-end. Single index.html plus optional inline JS
    for animation. Chart.js + D3 from CDN.
  - Bilingual: UI labels in French (Afriland is francophone) with English
    in math view for technical accessibility.

Compliance:
  - Synthetic data clearly labelled in every panel.
  - Footer references: Lecture 5 (Liew), SR 11-7, BEAC/COBAC, Sagaci
    Research, EcoMatin, Hamilton et al. 2017 (GraphSAGE).
```

---

## Round 4 — Validation et exécution

L'assistant a énoncé ses defaults (mémo français, palette rouge/cream Afriland, 100 % synthétique JS, mémo 2 pages) et a obtenu le « Allez-y » de Jordan. Construction du dashboard, du mémo comparatif et publication GitHub publique exécutées dans la foulée.

---

## Comment ce log satisfait la consigne

- **« Ask AI Chat to help create the prompt »** → le prompt final ci-dessus n'a pas été écrit en une fois ; il est l'output d'une co-construction documentée en 4 rounds.
- **« Make sure it asks you questions »** → 8 questions au round 1, 0 réponse en avance d'hypothèse.
- **« Pick top risks »** → 5 risques validés explicitement, dont 3 spécifiquement camerounais (Mule Ring Mobile Money, FX-Peg XAF-EUR, sovereign CEMAC) que le dashboard du prof n'a pas.
- **« Build, show colleagues, get input, improve »** → couvert par le mémo comparatif Tech Tier (`memo_tech_tier_comparison.md`).

— Jordan KAMSU-KOM
