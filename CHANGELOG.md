# CHANGELOG

## v1.0.1 — 2026-12-18

### 新增

- 扩展图标：`icon.svg` 矢量源 + 16/32/48/128 四档 PNG，写入 `manifest.icons`。

### 变更

- `manifest.json` 版本号 1.0.0 → 1.0.1。

## v1.0.0 — 2026-12-18

### 新增

- 内容脚本 `src/content.js`：捕获阶段记录按下元素，截断「跨元素且位移 > 4px」的 click，避免拖选越界被判定为点击遮罩。
- MV3 清单 `src/manifest.json`：`<all_urls>` + `all_frames` + `document_start`，覆盖 iframe 内的弹窗。
- 文档：`README.md`（安装与打包）、`docs/原理.md`（click 公共祖先推导与依据）、`DEVELOPMENT.md`（架构与三个关键问题）。

### 验证

- 手动自测：拖选文字越界松手弹窗保持打开；拖回弹窗内松手同样不关；遮罩正常点击仍可关闭。

## v0.1.0 — 2026-12-18

### 新增

- 从 knowledge-base 新项目模板（`monorepo` profile，repo-kit `2.10.0`）初始化。
