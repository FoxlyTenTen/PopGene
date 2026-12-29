# 🧬 PopGene Calculator

> **A Hardy-Weinberg calculator that shows every step, built for Biology students.**

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo%2054-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

[![Get it on Google Play](https://img.shields.io/badge/Google%20Play-Download-414141?style=for-the-badge&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.foxlyproxy.PopGenCalculator)

---

## 📝 Overview

Population genetics questions need many small calculations, and one wrong step changes the whole answer.

PopGene Calculator works out the full set of values from a single starting point. It also shows the **formula and working** for each result, so students can check their own steps. It was built with Biology lecturers at Kolej Matrikulasi Kelantan and has **100+ users** on Google Play.

---

## ✨ Features

- **Seven calculators** for different starting information
- **Step-by-step working:** tap a result to see its formula and substitution
- **Total population option:** converts frequencies into numbers of individuals
- **Gene pool changes:** see new allele frequencies after individuals are added or removed
- **Consistent rounding:** decimal places follow the population size or the input
- **Works on the device:** calculations need no account or server

### 🧮 Calculators

| Start with | You get |
|---|---|
| Total population and dominant individuals | Allele, genotype and phenotype values, plus gene pool changes |
| Total population and recessive individuals | Allele, genotype and phenotype values, plus gene pool changes |
| Dominant allele frequency (p) | Genotype and phenotype frequencies |
| Recessive allele frequency (q) | Genotype and phenotype frequencies |
| % of dominant individuals | Allele and genotype frequencies |
| % of recessive individuals | Allele and genotype frequencies |
| Number of each genotype | Gene pool: allele and genotype frequencies |

---

## 🏗️ Technical Architecture

```mermaid
flowchart TD
    U["Student or lecturer"] --> H["Home screen<br/>choose a calculator"]
    H --> C["Calculator module<br/>one per question type"]
    C --> V["Check the input"]
    V --> E["Hardy-Weinberg formulas"]
    E --> R["Results table"]
    R -->|"Tap a result"| W["Formula and working"]
    B["Expo EAS Build"] --> GP["Google Play"]
```

### 📐 The maths

```
p + q = 1
p² + 2pq + q² = 1
```

| Symbol | Meaning |
|---|---|
| `p`, `q` | Dominant and recessive allele frequency |
| `p²`, `q²` | Homozygous dominant and homozygous recessive frequency |
| `2pq` | Heterozygous frequency |

---

## 🛠️ Tech Stack

| Area | Technology |
|---|---|
| **App** | React Native 0.81, React 19, TypeScript |
| **Framework** | Expo 54, Expo Router |
| **Build and updates** | EAS Build, Expo Updates |
| **Release** | Google Play |

---

## 🚀 Getting Started

```bash
git clone https://github.com/FoxlyTenTen/PopGene.git
cd PopGene
npm install
npx expo start
```

Press `a` to open it on an Android emulator, or `w` for the browser.

---

## 📁 Project Structure

```
PopGene/
├── app/index.tsx           # Home screen and calculator menu
├── components/header.tsx
├── formula/
│   ├── PopDomAllele.tsx    # Population and dominant individuals
│   ├── PopRecAllele.tsx    # Population and recessive individuals
│   ├── FreqDomAllele.tsx   # From p
│   ├── FreqRecAllele.tsx   # From q
│   ├── DomPerc.tsx         # From % dominant
│   ├── RecPerc.tsx         # From % recessive
│   └── GenPool.tsx         # From genotype counts
└── eas.json                # Build profiles
```

---

## 👤 Author

**Mohd Adli Syukri** · [GitHub](https://github.com/FoxlyTenTen) · [LinkedIn](https://www.linkedin.com/in/adli-syukri-8a782a28a)
