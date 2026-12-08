# ArchWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

ИИ-рабочая среда для архитекторов на всём жизненном цикле проектирования

**2.7.1** · Рабочий стол для архитекторов: агенты ИИ охватывают полный поток от концепции и эскизного проекта до рабочей документации и закрытия.

*Обзор проекта / Project overview*

*Меню агентов / Agent menu*

*Новый проект / обзор / New project / overview*

*Задание на проектирование / Design brief*

- Агенты, организованные по стадии проектирования: эскизный проект, развитие проекта, рабочая документация, поддержка на площадке и закрытие.
- Обзор проекта, шкала фаз, панель свойств и палитра команд; данные остаются локальными.
- Режим офлайн-моделирования, с необязательной генерацией и проверкой LLM.
- Экспорт в Word и похожие артефакты; сквозные тесты Playwright могут снимать скриншоты.

- Electron
- JavaScript
- Playwright (e2e)

Исходный код в корне репозитория (`package.json` и `src/main.js`). В этом репозитории установщиков нет.

```bash
npm install
npm start            # настольное приложение Electron
npm run preview      # http://localhost:5173
npm test             # Playwright
```

- [Исходный код и скрипты](package.json)

## Снимки экрана

![Обзор проекта](docs/screenshots/01.png)

*Обзор проекта*

![Меню агента](docs/screenshots/02.png)

*Меню агента*

![Новый проект / обзор](docs/screenshots/03.png)

*Новый проект / обзор*

![Дизайн-бриф](docs/screenshots/04.png)

*Дизайн-бриф*

## Возможности

- Агенты, организованные по стадии проектирования: эскизный проект, развитие проекта, рабочая документация, поддержка на площадке и закрытие.
- Обзор проекта, шкала фаз, панель свойств и палитра команд; данные остаются локальными.
- Офлайн-режим моделирования, с необязательной генерацией и проверкой LLM.
- Экспорт в Word и похожие артефакты; сквозные тесты Playwright могут снимать скриншоты.

## Требования

- Electron
- JavaScript
- Playwright (e2e)

## Установка

Исходный код в корне репозитория (`package.json` и `src/main.js`). В этом репозитории установщиков нет.

```bash
npm install
npm start            # настольное приложение Electron

```

## Технологии

- Electron
- JavaScript
- Playwright (e2e)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

