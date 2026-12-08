# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Bancada de IA para arquitetos ao longo do ciclo de conceção

**2.7.1** · Uma bancada para arquitetos: os agentes de IA cobrem o fluxo completo, da conceção e do esquema aos documentos de construção e ao encerramento.

*Visão geral do projeto / Project overview*

*Menu de agentes / Agent menu*

*Novo projeto / visão geral / New project / overview*

*Caderno de encargos de conceção / Design brief*

- Agentes organizados por fase de conceção: conceção esquemática, desenvolvimento do projeto, documentos de construção, apoio no local e encerramento.
- Visão geral do projeto, cronologia de fases, painel de propriedades e paleta de comandos; os dados permanecem locais.
- Modo de simulação sem ligação, com geração e revisão LLM opcionais.
- Exportação para Word e artefactos semelhantes; os testes e2e do Playwright podem capturar ecrãs.

- Electron
- JavaScript
- Playwright (e2e)

O código está na raiz do repositório (`package.json` e `src/main.js`). Este repositório não inclui instaladores.

```bash
npm install
npm start            # aplicação de ambiente de trabalho Electron
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [Código e scripts](package.json)

## Capturas de ecrã

![Visão geral do projeto](docs/screenshots/01.png)

*Visão geral do projeto*

![Menu do agente](docs/screenshots/02.png)

*Menu do agente*

![Novo projeto / visão geral](docs/screenshots/03.png)

*Novo projeto / visão geral*

![Briefing de conceção](docs/screenshots/04.png)

*Briefing de conceção*

## Funcionalidades

- Agentes organizados por fase de conceção: conceção esquemática, desenvolvimento do projeto, documentos de construção, apoio no local e encerramento.
- Visão geral do projeto, cronologia de fases, painel de propriedades e paleta de comandos; os dados permanecem locais.
- Modo de simulação sem ligação, com geração e revisão LLM opcionais.
- Exportação para Word e artefactos semelhantes; os testes e2e do Playwright podem capturar ecrãs.

## Requisitos

- Electron
- JavaScript
- Playwright (e2e)

## Instalação

O código está na raiz do repositório (`package.json` e `src/main.js`). Este repositório não inclui instaladores.

```bash
npm install
npm start            # aplicação de ambiente de trabalho Electron

```

## Stack tecnológica

- Electron
- JavaScript
- Playwright (e2e)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

