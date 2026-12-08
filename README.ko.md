# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

설계 수명 주기 전반의 건축가를 위한 AI 작업대

**2.7.1** · 건축가를 위한 작업대: AI 에이전트가 구상과 기본 설계부터 시공 문서와 마감까지 전체 흐름을 다룹니다.

*프로젝트 개요 / Project overview*

*에이전트 메뉴 / Agent menu*

*새 프로젝트 / 프로젝트 개요 / New project / overview*

*설계 과업서 / Design brief*

- 설계 단계별로 정리된 에이전트: 기본 설계, 실시 설계, 시공 문서, 현장 지원, 마감.
- 프로젝트 개요, 단계 타임라인, 속성 패널, 명령 팔레트. 데이터는 로컬에 남습니다.
- 오프라인 시뮬레이션 모드. 선택적 LLM 생성과 검토가 있습니다.
- Word와 비슷한 산출물로 내보내기. Playwright e2e 테스트로 스크린샷을 찍을 수 있습니다.

- Electron
- JavaScript
- Playwright(e2e)

소스는 저장소 루트(`package.json`과 `src/main.js`)에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm start            # Electron 데스크톱 앱
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [소스와 스크립트](package.json)

## 스크린샷

![프로젝트 개요](docs/screenshots/01.png)

*프로젝트 개요*

![에이전트 메뉴](docs/screenshots/02.png)

*에이전트 메뉴*

![새 프로젝트 / 개요](docs/screenshots/03.png)

*새 프로젝트 / 개요*

![디자인 브리프](docs/screenshots/04.png)

*디자인 브리프*

## 기능

- 설계 단계별로 정리된 에이전트: 기본 설계, 실시 설계, 시공 문서, 현장 지원, 마감.
- 프로젝트 개요, 단계 타임라인, 속성 패널, 명령 팔레트. 데이터는 로컬에 남습니다.
- 오프라인 시뮬레이션 모드. 선택적 LLM 생성과 검토도 가능합니다.
- Word와 비슷한 산출물로 내보내기. Playwright e2e 테스트로 스크린샷을 찍을 수 있습니다.

## 요구 사항

- Electron
- JavaScript
- Playwright(e2e)

## 설치

소스는 저장소 루트(`package.json`과 `src/main.js`)에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm start            # Electron 데스크톱 앱

```

## 기술 스택

- Electron
- JavaScript
- Playwright(e2e)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

