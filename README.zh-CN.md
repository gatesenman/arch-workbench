# ArchWorkbench

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

ArchWorkbench — 建筑师专属 AI 工作台

**2.7.1** · 建筑师专属工作台：用 AI 智能体覆盖方案设计、初步设计、施工图到竣工的全流程。

*项目总览 / Project overview*

*智能体菜单 / Agent menu*

*新建项目 / 项目总览 / New project / overview*

*设计任务书 / Design brief*

- 按建筑设计阶段组织智能体：方案设计、初步设计、施工图、施工配合、竣工验收。
- 项目总览、阶段时间线、属性面板与命令面板；数据保存在本机。
- 可离线模拟运行；可选接入 LLM 进行生成与校核。
- 支持导出 Word 等成果，并可用 Playwright 做端到端测试与截图。

- Electron
- JavaScript
- Playwright（e2e）

源码在仓库根目录（`package.json` 与 `src/main.js`）。本仓库不包含安装包。

```bash
npm install
npm start            # Electron 桌面端
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [源码与脚本](package.json)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 声明为 MIT。根目录现已提供 [LICENSE](LICENSE) 文件（MIT）。

## 界面截图

![项目总览](docs/screenshots/01.png)

*项目总览*

![智能体菜单](docs/screenshots/02.png)

*智能体菜单*

![新建项目 / 项目总览](docs/screenshots/03.png)

*新建项目 / 项目总览*

![设计任务书](docs/screenshots/04.png)

*设计任务书*

## 功能特性

- 按建筑设计阶段组织智能体：方案设计、初步设计、施工图、施工配合、竣工验收。
- 项目总览、阶段时间线、属性面板与命令面板；数据保存在本机。
- 可离线模拟运行；可选接入 LLM 进行生成与校核。
- 支持导出 Word 等成果，并可用 Playwright 做端到端测试与截图。

## 运行环境

- Electron
- JavaScript
- Playwright（e2e）

## 安装

源码在仓库根目录（`package.json` 与 `src/main.js`）。本仓库不包含安装包。

```bash
npm install
npm start            # Electron 桌面端

```

## 技术栈

- Electron
- JavaScript
- Playwright（e2e）

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/arch-workbench/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。
