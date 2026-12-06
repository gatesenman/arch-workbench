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
