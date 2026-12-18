# AGENTS.md · edge-text-select-guard 项目规则

> 📌 **文档基线**：2026-12-18（`initial`）—— 从 knowledge-base 新项目模板创建
> **更新文档/代码后，请更新此行**（日期 + 新 commit hash），并在 CHANGELOG 追加版本

本仓库是 edge-text-select-guard。回答相关问题前先读这份，再读 [docs/index.md](docs/index.md)。

## 技术栈

- 浏览器扩展 Manifest V3，纯原生 JS，无构建步骤、无第三方依赖
- 目标环境：Microsoft Edge / Chromium ≥ 120（zip 拖入安装在 Chromium 120 已确认）
- 图标：PNG 16/32/48/128，矢量源 `src/icon.svg`

## 关键坑（3~5 条，越具体越好）

- 拖选越界会误关弹窗：浏览器把跨元素 click 派发给按下与松开目标的**最近公共祖先**，弹窗库据此判定「点了遮罩」→ 记录按下元素 + 位移阈值后截断，详见 `DEVELOPMENT.md`。
- 只看 `e.target !== pressEl` 不够：按在子元素、松在父元素的轻微手抖也会跨元素 → 必须叠加位移阈值（4px），否则按钮会偶发点不动。
- 注入时机决定成败：必须在 `document_start` + 捕获阶段注册，晚于页面脚本就拦不住框架根容器上的监听。
- 改了因为清单相关的任何字段（图标、权限、版本）都要在 `edge://extensions` 手动「重新加载」，未打包扩展不会热更。
- 拖入 zip 安装的前置条件：开发者模式已开、一次只拖一个文件、`manifest.json` 位于压缩包最外层。

## 约定

- 中文文档；标题与文件名一致，不带空格
- 改真源时，**同一个 PR** 带上所有引用它的文档
- 同一命令、清单、报错表只允许一个权威位置；别处链接，不复制
- 未验证的内容不写进正文；确需提及就标「暂未验证」
- `docs/_generated/` 由生成器产出，不要手改
- 不按站点写选择器：规则必须与站点无关，否则等于给每个网站维护一份补丁

## 常用命令

```bash
python tools/repo-kit/check_repo.py --root .
python tools/repo-kit/generate.py --root . --check
pwsh tools/update-repo-kit.ps1 -Check
```

打包（PowerShell）：

```powershell
Compress-Archive -Path src\* -DestinationPath edge-text-select-guard.zip -Force
```

## 当前规模

- 页面：3（critical=0）
- 按 type：explanation=1, how-to=1, reference=1
- 词表版本：2.10.0

## 边界

机器只保结构、链接、真源与新鲜度；语义正确性靠人审。不要把本文件写成第二本规范。
