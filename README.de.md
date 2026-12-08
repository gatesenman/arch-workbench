# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

KI-Werkbank für Architekten über den gesamten Gestaltungslebenszyklus

**2.7.1** · Eine Werkbank für Architekten: KI-Agenten decken den gesamten Ablauf vom Konzept und Vorentwurf bis zu den Ausführungsunterlagen und dem Abschluss ab.

*Projektübersicht / Project overview*

*Agentenmenü / Agent menu*

*Neues Projekt / Übersicht / New project / overview*

*Gestaltungsbriefing / Design brief*

- Nach Gestaltungsphase geordnete Agenten: Vorentwurf, Entwurfsentwicklung, Ausführungsunterlagen, Baustellenunterstützung und Abschluss.
- Projektübersicht, Phasenzeitlinie, Eigenschaftenleiste und Befehlspalette; Daten bleiben lokal.
- Offline-Simulationsmodus, mit optionaler LLM-Erzeugung und Prüfung.
- Export nach Word und ähnlichen Artefakten; Playwright-e2e-Tests können Bildschirmfotos aufnehmen.

- Electron
- JavaScript
- Playwright (e2e)

Der Quellcode liegt im Wurzelverzeichnis des Repositories (`package.json` und `src/main.js`). Dieses Repository enthält keine Installer.

```bash
npm install
npm start            # Electron-Desktop-App
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [Quellcode und Skripte](package.json)

## Screenshots

![Projektüberblick](docs/screenshots/01.png)

*Projektüberblick*

![Agentenmenü](docs/screenshots/02.png)

*Agentenmenü*

![Neues Projekt / Überblick](docs/screenshots/03.png)

*Neues Projekt / Überblick*

![Gestaltungsbriefing](docs/screenshots/04.png)

*Gestaltungsbriefing*

## Funktionen

- Nach Gestaltungsphase geordnete Agenten: Vorentwurf, Entwurfsentwicklung, Ausführungsunterlagen, Baustellenunterstützung und Abschluss.
- Projektübersicht, Phasenzeitlinie, Eigenschaftenleiste und Befehlspalette; Daten bleiben lokal.
- Offline-Simulationsmodus, mit optionaler LLM-Erzeugung und -Prüfung.
- Export nach Word und ähnlichen Artefakten; Playwright-e2e-Tests können Bildschirmfotos aufnehmen.

## Voraussetzungen

- Electron
- JavaScript
- Playwright (e2e)

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories (`package.json` und `src/main.js`). Dieses Repository enthält keine Installer.

```bash
npm install
npm start            # Electron-Desktop-App

```

## Technik

- Electron
- JavaScript
- Playwright (e2e)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/arch-workbench/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/arch-workbench/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

