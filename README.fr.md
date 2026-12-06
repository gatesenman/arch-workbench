# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Banc de travail IA pour architectes tout au long du cycle de conception

**2.7.1** · Un plan de travail pour architectes : les agents IA couvrent tout le flux, de l'idée et de l'esquisse aux documents de construction et à la clôture.

*Aperçu du projet / Project overview*

*Menu des agents / Agent menu*

*Nouveau projet / aperçu / New project / overview*

*Cahier des charges de conception / Design brief*

- Agents organisés par phase de conception : esquisse, développement du projet, documents de construction, soutien sur site et clôture.
- Aperçu du projet, chronologie des phases, panneau de propriétés et palette de commandes ; les données restent locales.
- Mode de simulation hors ligne, avec génération et relecture LLM facultatives.
- Export vers Word et des artefacts similaires ; les tests e2e Playwright peuvent capturer des écrans.

- Electron
- JavaScript
- Playwright (e2e)

Les sources sont à la racine du dépôt (`package.json` et `src/main.js`). Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm start            # application de bureau Electron
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [Sources et scripts](package.json)

## Captures d'écran

![Aperçu du projet](docs/screenshots/01.png)

*Aperçu du projet*

![Menu de l'agent](docs/screenshots/02.png)

*Menu de l'agent*

![Nouveau projet / aperçu](docs/screenshots/03.png)

*Nouveau projet / aperçu*

![Brief de conception](docs/screenshots/04.png)

*Brief de conception*

## Fonctionnalités

- Agents organisés par phase de conception : esquisse, développement du projet, documents de construction, soutien sur site et clôture.
- Aperçu du projet, chronologie des phases, panneau de propriétés et palette de commandes ; les données restent locales.
- Mode de simulation hors ligne, avec génération et relecture LLM facultatives.
- Export vers Word et des artefacts similaires ; les tests e2e Playwright peuvent capturer des écrans.

## Prérequis

- Electron
- JavaScript
- Playwright (e2e)

## Installation

Les sources sont à la racine du dépôt (`package.json` et `src/main.js`). Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm start            # application bureau Electron

```

## Pile technique

- Electron
- JavaScript
- Playwright (e2e)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.
