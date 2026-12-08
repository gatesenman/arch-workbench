# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

ArchWorkbench — 建築師專屬 AI 工作檯

**2.7.1** · 建築師專屬工作檯：用 AI 智能體覆蓋方案設計、初步設計、施工圖到竣工的全流程。

*項目總覽 / Project overview*

*智能體菜單 / Agent menu*

*新建項目 / 項目總覽 / New project / overview*

*設計任務書 / Design brief*

- 按建築設計階段組織智能體：方案設計、初步設計、施工圖、施工配合、竣工驗收。
- 項目總覽、階段時間線、屬性面板與命令面板；資料保存在本機。
- 可離線模擬運行；可選接入 LLM 進行生成與校核。
- 支持匯出 Word 等成果，並可用 Playwright 做端到端測試與截圖。

- Electron
- JavaScript
- Playwright（e2e）

源碼在倉庫根目錄（`package.json` 與 `src/main.js`）。本倉庫不包含安裝包。

```bash
npm install
npm start            # Electron 桌面端
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [源碼與腳本](package.json)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 聲明爲 MIT。根目錄現已提供 [LICENSE](LICENSE) 檔案（MIT）。

## 介面截圖

![項目總覽](docs/screenshots/01.png)

*項目總覽*

![智能體菜單](docs/screenshots/02.png)

*智能體菜單*

![新建項目 / 項目總覽](docs/screenshots/03.png)

*新建項目 / 項目總覽*

![設計任務書](docs/screenshots/04.png)

*設計任務書*

## 功能特色

- 按建築設計階段組織智能體：方案設計、初步設計、施工圖、施工配合、竣工驗收。
- 項目總覽、階段時間線、屬性面板與命令面板；資料保存在本機。
- 可離線模擬運行；可選接入 LLM 進行生成與校核。
- 支持匯出 Word 等成果，並可用 Playwright 做端到端測試與截圖。

## 執行環境

- Electron
- JavaScript
- Playwright（e2e）

## 安裝

源碼在倉庫根目錄（`package.json` 與 `src/main.js`）。本倉庫不包含安裝包。

```bash
npm install
npm start            # Electron 桌面端

```

## 技術棧

- Electron
- JavaScript
- Playwright（e2e）

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/arch-workbench/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

