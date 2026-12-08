# ArchWorkbench

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI workbench for architects across the design lifecycle

**2.7.1** · A workbench for architects: AI agents cover the full flow from concept and schematic design through construction documents and closeout.

*Project overview*

*Agent menu*

*New project / overview*

*Design brief*

- Agents organized by design phase: schematic design, design development, construction documents, site support, and closeout.
- Project overview, phase timeline, property panel, and command palette; data stays local.
- Offline simulation mode, with optional LLM generation and review.
- Export to Word and similar artifacts; Playwright e2e tests can capture screenshots.

- Electron
- JavaScript
- Playwright (e2e)

Source is at the repository root (`package.json` and `src/main.js`). This repository does not include installers.

```bash
npm install
npm start            # Electron desktop app
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [Source and scripts](package.json)

## Screenshots

![Project overview](docs/screenshots/01.png)

*Project overview*

![Agent menu](docs/screenshots/02.png)

*Agent menu*

![New project / overview](docs/screenshots/03.png)

*New project / overview*

![Design brief](docs/screenshots/04.png)

*Design brief*

## Features

- Agents organized by design phase: schematic design, design development, construction documents, site support, and closeout.
- Project overview, phase timeline, property panel, and command palette; data stays local.
- Offline simulation mode, with optional LLM generation and review.
- Export to Word and similar artifacts; Playwright e2e tests can capture screenshots.

## Requirements

- Electron
- JavaScript
- Playwright（e2e）

## Installation

Source is at the repository root (`package.json` and `src/main.js`). This repository does not include installers.

```bash
npm install
npm start            # Electron desktop app

```

## Tech stack

- Electron
- JavaScript
- Playwright（e2e）

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/arch-workbench/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

