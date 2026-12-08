# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Banco de trabajo de IA para arquitectos a lo largo del ciclo de diseño

**2.7.1** · Un banco de trabajo para arquitectos: los agentes de IA cubren el flujo completo desde el concepto y el diseño esquemático hasta los documentos de construcción y el cierre.

*Vista general del proyecto / Project overview*

*Menú de agentes / Agent menu*

*Proyecto nuevo / vista general / New project / overview*

*Encargo de diseño / Design brief*

- Agentes organizados por fase de diseño: diseño esquemático, desarrollo del diseño, documentos de construcción, apoyo en obra y cierre.
- Vista general del proyecto, cronología de fases, panel de propiedades y paleta de comandos; los datos permanecen locales.
- Modo de simulación sin conexión, con generación y revisión de LLM opcionales.
- Exportación a Word y artefactos similares; las pruebas e2e de Playwright pueden capturar pantallas.

- Electron
- JavaScript
- Playwright (e2e)

El código está en la raíz del repositorio (`package.json` y `src/main.js`). Este repositorio no incluye instaladores.

```bash
npm install
npm start            # aplicación de escritorio Electron
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [Código y scripts](package.json)

## Capturas de pantalla

![Resumen del proyecto](docs/screenshots/01.png)

*Resumen del proyecto*

![Menú del agente](docs/screenshots/02.png)

*Menú del agente*

![Proyecto nuevo / resumen](docs/screenshots/03.png)

*Proyecto nuevo / resumen*

![Informe de diseño](docs/screenshots/04.png)

*Informe de diseño*

## Funciones

- Agentes organizados por fase de diseño: diseño esquemático, desarrollo del diseño, documentos de construcción, apoyo en obra y cierre.
- Vista general del proyecto, cronología de fases, panel de propiedades y paleta de comandos; los datos permanecen locales.
- Modo de simulación sin conexión, con generación y revisión LLM opcionales.
- Exportación a Word y artefactos similares; las pruebas e2e de Playwright pueden capturar pantallas.

## Requisitos

- Electron
- JavaScript
- Playwright (e2e)

## Instalación

El código está en la raíz del repositorio (`package.json` y `src/main.js`). Este repositorio no incluye instaladores.

```bash
npm install
npm start            # aplicación de escritorio Electron

```

## Stack tecnológico

- Electron
- JavaScript
- Playwright (e2e)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

