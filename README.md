<p align="center">
  <img src="public/icons/icon.svg" width="80" height="80" alt="PageSpec Logo" />
</p>

<h1 align="center">PageSpec</h1>

<p align="center">
  <b>High-efficiency web PRD, UI design & API specification extractor browser extension (Chrome MV3 & Firefox MV2/MV3)</b><br />
  <sub>English | <a href="README.zh-CN.md">简体中文</a> · <a href="https://spec.balmjs.com">Official Portal</a> · <a href="https://spec.balmjs.com/privacy">Privacy Policy</a></sub>
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/pagespec-%E2%80%94-web-prd-design/bbfpjmdgmgdgiobkfbnnidjbgnbfaeco"><img src="https://img.shields.io/badge/Chrome_Web_Store-Install-4285F4?logo=googlechrome&logoColor=white" alt="Chrome Web Store" /></a>
  <a href="https://addons.mozilla.org/en-US/firefox/addon/page-spec/"><img src="https://img.shields.io/badge/Firefox_Add--ons-Install-FF7139?logo=firefoxbrowser&logoColor=white" alt="Firefox Add-ons" /></a>
  <a href="https://github.com/balmjs/page-spec/releases"><img src="https://img.shields.io/github/v/release/balmjs/page-spec?color=indigo" alt="Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
  <a href="https://wxt.dev/"><img src="https://img.shields.io/badge/Framework-WXT-orange.svg" alt="WXT" /></a>
</p>

---

**PageSpec** is a developer-centric browser extension engineered to extract structured context from authenticated web PRDs & prototypes (Tencent Docs, WeChat SmartPages, Feishu/Lark, Yuque, Confluence, Notion, Axure Cloud, Pixso, Modao, Mockplus RP), online design platforms (Figma, Zeplin, Sketch, MasterGo, Lanhu, Mockplus, Pixso), and Swagger/OpenAPI docs—**zero backend, zero API tokens**.

Simply bind your local project root folder once—PageSpec extracts authenticated web content into structured **Markdown** bundles and co-located high-resolution assets directly inside **`specs/{prd,design,api,qa}`** (auto-created with anti-nesting protection, customizable per-project root naming such as `docs/specs`, and automatic conflict detection)—**100% locally and offline**, empowering Agentic Coding in **Cursor**, **Claude Code**, **Windsurf**, and **Codex**.

---

## ✨ Key Features

### 1. 🛡️ Multi-Platform PRD & Prototype Penetration (Docs + Interactive Prototypes)
- **Deep Frame Penetration**: Penetrates all sub-frames via Chrome MV3 `all_frames: true` to bypass cross-origin isolation across Tencent Docs, WeChat SmartPages, Feishu/Lark, Yuque, Confluence, Notion, Axure Cloud (`*.axshare.com`), Pixso, Modao, and Mockplus RP.
- **Dual-Track Prototype PRD Engine**: Combines outer-shell Page Notes, sitemap breadcrumbs, and inner Widget Interaction Annotations with a clean, toolbar-free wireframe visual snapshot (`./assets/<spec>/prototype-001.png`) so visual AI agents see both the wireframe and the interaction rules.
- **Content Density Scoring & Session-Authenticated Assets**: Automatically differentiates navigation/sidebar menus from the core specification body, downloading high-res images, recordings, and Canvas/SVG elements concurrently inside your authenticated browser session.
- **Tencent Docs AST & SmartPage Engine**: Direct AST and block normalization for Tencent Docs and WeChat SmartPages, preserving headings, blockquotes, lists, hyperlinks, and tables without layout destruction.

### 2. 🎨 Multi-Platform UI Design, Vector SVG & WebGL Canvas Extractor (Figma / Zeplin / Sketch / MasterGo / Lanhu / Mockplus / Pixso)
- **Zero-Token HD & Vector Capture**: Detects design artboards and standalone inline `<svg>` vectors (`>= 48×48`, XSS-sanitized) across Figma, Zeplin, Sketch Web, MasterGo, Lanhu, Mockplus, Pixso, and web galleries inside your authenticated session—stripping unsigned CDN/OSS/Imgix thumbnail parameters (`x-oss-process`, `imageMogr2`, `w`/`h`/`fit`/`q`, etc.) to recover full-resolution originals with automatic fallback.
- **WebGL Canvas Viewport Crop Fallback**: Automatically detects blank WebGL frames (`preserveDrawingBuffer: false` in Figma / MasterGo / Pixso) and falls back to clean active-tab canvas region cropping—excluding editor toolbars/sidebars—while capturing inspector color/typography tokens and CSS annotations into `specs/design/<title>.md`.

### 3. ⚡ Categorized `specs/` Sync, Incremental Diff & Section Trimming
- **Smart Root Auto-Organization (`specs/{prd,design,api,qa}`)**: Select your project root folder (e.g., `my-app/`) and PageSpec automatically creates `specs/prd/`, `specs/design/`, and `specs/api/` without polluting your project root. Prevents accidental nesting, supports customizable root directory names or nested relative paths (e.g., `docs/specs`, `page-specs`, `.specs`) remembered per project, and detects existing non-PageSpec `specs/` folders with one-click switching.
- **Automatic Incremental Spec Diff**: When re-extracting an updated PRD, Design, or API doc over an existing local file, PageSpec computes section- & line-level changes and emits `<title>.diff.md` along with a one-click incremental AI prompt.
- **Interactive Section Trimmer**: Automatically skips noisy sections (e.g., *Revision History* / *Changelog*) and provides a collapsible section tree to prune unwanted headings and overwrite locally.

### 4. 🔌 Selective OpenAPI / Swagger Spec Extraction
- **Endpoint Search & Filtering**: Sniffs OpenAPI/Swagger endpoints into a searchable, tag-filterable checklist so you export only the exact endpoints required for your current task—eliminating 90% of irrelevant context noise.
- **High-Fidelity `$ref` Dereferencing**: Automatically resolves `$ref` schemas, flattens nested dot-path attribute tables, and synthesizes example JSON payloads; falls back cleanly to Deep DOM parsing for Knife4j, Apifox, and Redoc.

### 5. 📦 SpecBundle & Opt-In SpecLoop Bidirectional Bridge
- **Standard `.specbundle.zip`**: Export any PRD, Design, or API extraction with a structured `manifest.json` for downstream toolchain ingestion.
- **Pure Standalone by Default & Opt-In Sync**: PageSpec remains 100% standalone and clutter-free when disconnected. If your team runs a self-hosted **SpecLoop** workspace, you can authorize in one click (no manual token copy-paste), opt in via an unchecked-by-default checkbox to sync specs into a task, pull finalized specs or failed QA bug packs into `specs/qa/`, and unlock the conditional **Live QA Companion** tab for one-click viewport screenshots and console/HTTP error capture.

### 6. 🌐 Full Internationalization (i18n)
- **Automatic Locale Detection**: Automatically detects and adapts to your browser or OS preferred language (English or Simplified Chinese).
- **On-the-Fly Toggle**: Easily switch languages anytime using the `EN / 中` button in the header bar.

---

## 💡 AI Agent Coding Workflow

```text
[ Browser PRD / Prototype / Design Board / Swagger Page ]
                     │
              ( Click PageSpec )
                     ▼
[ Auto-organized in <project-root>/specs/ ]
  ├── prd/
  │     ├── UserModule.md
  │     └── assets/UserModule/prototype-001.png
  ├── design/
  │     ├── UserModule.md
  │     └── assets/UserModule/design-001.png
  ├── api/
  │     └── UserModule.md
  └── qa/                     (optional, synced from SpecLoop)
        └── UserModule-bugs.md
                     │
                     ▼
[ Prompt in Cursor / Claude Code ]
  "@specs/prd/UserModule.md @specs/design/UserModule.md @specs/api/UserModule.md
   Please implement this feature module following the specification, artboards, and API contract."
```

---

## 📦 Installation & Getting Started

### Browser Stores (Recommended)
- **Chrome / Edge / Brave (Chromium)**: [Install from Chrome Web Store](https://chromewebstore.google.com/detail/pagespec-%E2%80%94-web-prd-design/bbfpjmdgmgdgiobkfbnnidjbgnbfaeco)
- **Firefox**: [Install from Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/page-spec/)

### Offline Pre-Built Packages (GitHub Releases)

For offline or intranet workstations where store access is unavailable (works across Linux, macOS, and Windows):

#### Chrome / Edge / Brave (Chromium-Based Browsers)
1. Download `page-spec-<version>-chrome.zip` from [GitHub Releases](https://github.com/balmjs/page-spec/releases).
2. Unzip the archive into a permanent local folder (do not delete this folder while the extension is loaded).
3. Open your browser's extensions page (`chrome://extensions/` or `edge://extensions/`).
4. Enable **"Developer mode"** in the top-right corner.
5. Click **"Load unpacked"** and select the unzipped folder.

#### Firefox
1. Download `page-spec-<version>-firefox.zip` from [GitHub Releases](https://github.com/balmjs/page-spec/releases).
2. Unzip the archive into a local folder.
3. Open `about:debugging#/runtime/this-firefox`.
4. Click **"Load Temporary Add-on..."** and select `manifest.json` inside the unzipped folder.
   *(Note: Firefox automatically unloads temporary add-ons on browser restart; for persistent one-click installation, use [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/page-spec/).)*

### Quick Verification (First Extraction)
1. Open any authenticated PRD, prototype, design board, or Swagger/OpenAPI page and click the **PageSpec** icon (or dock it in Chrome's Side Panel / Firefox Sidebar).
2. Click **Bind Project Folder** once and select your local repository root (e.g. `my-app/`).
3. Run an extraction—files and co-located assets write straight into `<project-root>/specs/{prd,design,api}/` (or download as `.zip` on browsers without File System Access).

---

## 🛠 Development & Build

### Prerequisites (Linux / macOS / Windows)
- [Node.js](https://nodejs.org/) >= 20
- [pnpm](https://pnpm.io/) >= 9

### Commands

```bash
# Install dependencies & prepare types
pnpm install

# Start development in Chrome
pnpm dev

# Start development in Firefox
pnpm dev:firefox

# Typecheck & run unit tests
pnpm typecheck && pnpm test

# Build production extensions
pnpm build
pnpm build:firefox

# Package ZIP bundles for distribution
pnpm zip
pnpm zip:firefox

# Automated release (interactively bumps version, builds Chrome & Firefox ZIPs, tags, and publishes to GitHub Releases)
pnpm release
```

---

## 📄 License & Privacy
- [MIT License](LICENSE) &copy; 2026 BalmJS
- [Privacy Policy](PRIVACY.md)
