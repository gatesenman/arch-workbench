# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

設計ライフサイクル全体にわたる建築家向け AI 作業台

**2.7.1** · 建築家向けの作業台：AI エージェントが構想と基本設計から施工図、締めまで、流れ全体をカバーします。

*プロジェクト概要 / Project overview*

*エージェントメニュー / Agent menu*

*新規プロジェクト / プロジェクト概要 / New project / overview*

*設計要件書 / Design brief*

- 設計段階ごとに整理されたエージェント：基本設計、実施設計、施工図、現場支援、締め。
- プロジェクト概要、段階タイムライン、プロパティパネル、コマンドパレット。データはローカルに残ります。
- オフラインシミュレーションモード。任意の LLM 生成とレビュー付き。
- Word や類似の成果物への書き出し。Playwright の e2e 試験でスクリーンショットを取れます。

- Electron
- JavaScript
- Playwright（e2e）

ソースはリポジトリのルート（`package.json` と `src/main.js`）にあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm start            # Electron デスクトップアプリ
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [ソースとスクリプト](package.json)

## スクリーンショット

![プロジェクト概要](docs/screenshots/01.png)

*プロジェクト概要*

![エージェントメニュー](docs/screenshots/02.png)

*エージェントメニュー*

![新規プロジェクト / 概要](docs/screenshots/03.png)

*新規プロジェクト / 概要*

![デザインブリーフ](docs/screenshots/04.png)

*デザインブリーフ*

## 機能

- 設計段階ごとに整理されたエージェント：基本設計、実施設計、施工図、現場支援、締め。
- プロジェクト概要、段階タイムライン、プロパティパネル、コマンドパレット。データはローカルに残ります。
- オフラインシミュレーションモード。任意の LLM 生成とレビューもできます。
- Word や類似の成果物への書き出し。Playwright の e2e 試験でスクリーンショットを取れます。

## 動作環境

- Electron
- JavaScript
- Playwright（e2e）

## インストール

ソースはリポジトリのルート（`package.json` と `src/main.js`）にあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm start            # Electron デスクトップアプリ

```

## 技術スタック

- Electron
- JavaScript
- Playwright（e2e）

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

