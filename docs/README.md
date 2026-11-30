# Expo 文档

这是 **Expo**、其 SDK、客户端和服务（**EAS**）的公开文档。本文档使用 Next.js 构建，可在线访问：https://docs.expo.dev/。

> [!NOTE]
> 贡献者请注意：如果希望更改同时应用于下一个 SDK 版本，请确保在 **pages/versions/unversioned** 中编辑 SDK 参考文档！

> [!TIP]
> 如果你正在查找 Expo 文档写作风格指南，请参阅 [Expo Documentation Style Guide](/guides/Expo%20Documentation%20Writing%20Style%20Guide.md)。

## 在开发模式下本地运行

1. 下载此代码库的副本。

```sh
git clone https://github.com/expo/expo.git
```

2. 然后进入 `docs` 目录并安装依赖：

```sh
pnpm install
```

3. 然后运行应用（请确保端口 `3002` 上没有运行任何服务器）：

```sh
pnpm dev
```

4. 现在文档已在 `http://localhost:3002` 运行，你对 Markdown 或 JavaScript 文件所做的任何更改都会自动触发重新加载。

### 在生产模式下本地运行

```sh
pnpm export
pnpm export-server
```

## 编辑文档内容

所有与文档相关的内容都位于 **pages** 目录中。我们使用 Markdown 编写文档，并借助自定义 React 组件提供额外功能，例如嵌入 Snack 示例、在终端组件中展示命令等。

文档分为以下主要章节。

- **Home**：提供从零开始创建项目到将其发布到应用商店的引导流程。
- **Guides**：通用且基础的指南，帮助你了解 Expo 的工作原理以及如何使用它。
- **EAS**：EAS 所有服务的详细文档。
- **Reference**：Expo 所有 API 和模块的详细参考文档。所有 Expo SDK API 文档均位于 **pages/versions** 目录下。我们会为 Expo Go 当前支持的每个 SDK 版本分别维护文档版本。详情请参阅[更新最新版 API 参考文档](#update-latest-version-of-api-reference-docs)。
- **Learn**：帮助你学习如何使用 Expo 和 React Native 的教程和指南。

> [!NOTE]
> 大多数 Expo 库的 API 文档使用 `et generate-docs-api-data` 命令从 TypeScript 源代码生成。参阅[更新 API 参考文档](#update-api-reference-docs)。

### 页面元数据

每个 Markdown 页面都可以在标题区域中提供元数据，格式如下：

```
---
metadata: goes here
---
```

元数据项包括：

- `title`：页面标题，会显示为标题并出现在搜索结果中。
- `description`：页面描述，会显示在搜索结果中；页面在社交媒体网站上分享时，也会作为 Open Graph 描述显示。
- `hideFromSearch`：是否在 Algolia 搜索结果中隐藏该页面。默认为 `false`。
- `hidden`：是否在侧边栏中隐藏该页面。默认为 `false`。
- `hideTOC`：是否隐藏目录（显示在右侧边栏中）。默认为 `false`。
- `sidebar_title`：侧边栏中显示的页面标题。默认为页面标题。
- `sidebar_order`：用于确定页面在侧边栏分组中的顺序权重的数字。默认为 `0`。负值会将页面排在字母顺序列表之前，正值则排在其后。
- `inExpoGo`：是否在侧边栏的 Third-party libraries 下列出 SDK 参考页面，而不是列在 Expo SDK 下。默认为 `false`。
- `maxHeadingDepth`：右侧目录中显示的标题最大层级。默认为 `3`。
- `isNew`：是否为页面显示“新”徽标。通常用于 Reference 下的 API 页面。默认为 `false`。
- `isDeprecated`：是否为页面显示“已弃用”徽标。通常用于 Reference 下的 API 页面。默认为 `false`。
- `isAlpha`：是否为页面显示 Alpha 徽标。默认为 `false`。
- `isBeta`：是否为页面显示 Beta 徽标。默认为 `false`。
- `isPreview`：是否为页面显示预览徽标。默认为 `false`。
- `searchRank`：介于 0 和 100 之间的数字，用于表示页面的相关性。此值会映射到 Algolia 的 `record.weight.pageRank` 属性。值越大，优先级越高。默认情况下，我们将此值设为 `5`，除非在 frontmatter 中另有指定。
- `searchPosition`：页面在搜索结果中的位置。此值会映射到 Algolia 的 `record.weight.position` 属性。Algolia 默认将此值设为 `0`。值越小，页面在结果中的位置越靠前。默认情况下，我们将此值设为 `50`，除非在 frontmatter 中另有指定。
- `hasVideoLink`：对于包含视频教程链接的页面，是否在侧边栏中显示视频链接图标。默认为 `false`。
- `cliVersion`：对于包含 CLI 徽标的页面，要显示的 CLI 版本。目前，此字段用于 EAS CLI 参考页面，并由 `pnpm eas-cli-sync` 自动填充。

### 编辑代码

文档使用 Next.js 和 TypeScript 编写。如果需要更改代码，请按照[在开发模式下本地运行](#to-run-locally-in-development-mode)部分中的步骤操作，然后打开另一个终端并以监听模式运行 TypeScript 编译器，它会监视代码更改并通知你错误。

```sh
pnpm watch
```

提交更改前，别忘了运行测试和代码检查工具。

```sh
pnpm test
pnpm lint
```

### 文案检查工具

完成文档编写或编辑后，运行以下脚本，根据 [Expo 写作风格指南](/guides/Expo%20Documentation%20Writing%20Style%20Guide.md)检查文档的风格和语法：

```sh
pnpm lint-prose
```

我们使用 [Vale](https://vale.sh/) 检查文档。Vale 二进制文件会在 `pnpm install` 期间通过 `postinstall` 脚本自动安装。若要手动安装或更新，请运行 `pnpm install-vale`。

#### 关闭文案检查工具

对于特殊情况，可以通过添加[注释分隔符](https://vale.sh/docs/keys/commentdelimiters)来关闭特定行或文本块的文案检查：

```mdx
{/* vale off */}

This is some text that will be ignored by Vale.

{/* vale on */}
```

> [!NOTE]
> 理想情况下，如果有相应模式，Vale 检查规则应随新增服务或功能一同更新。若要更新规则，请参阅 [**.vale**](/docs/.vale/writing-styles/expo-docs) 目录中已建立的规则。

<details>

<summary>替代方案：在 VS Code 中使用 Vale</summary>

你也可以在 VS Code 中使用 Vale。你需要：

- [在系统上安装 Vale](https://vale.sh/docs/vale-cli/installation/)
- [安装 Vale 的 VS Code 扩展](https://marketplace.visualstudio.com/items?itemName=ChrisChinchilla.vale-vscode)

打开你正在处理的文档文件（`*.mdx`），你可能会在 VS Code 编辑器中看到建议标记（黄色波浪线）。

</details>

## 重定向

我们使用两层重定向：

- **服务器端重定向**：在 `public/_redirects` 中定义，采用 Cloudflare Pages 重定向格式（`source_path destination_path status_code`，每行一条规则）。这些是针对简单一对一路径映射的 301 永久重定向，并且有利于 SEO。
- **客户端重定向**：位于 `common/client-redirects.ts`，会在 404 页面上运行，用于处理更复杂的规则（例如，移除 `.html`、版本回退），并捕获服务器端重定向不适用的情况（本地/开发/预览环境或遗漏的映射）。

某些索引页也会通过 `http-equiv="refresh"` 元标签在客户端重定向。这些页面会调用 `common/redirect.tsx` 中的 `redirect()`。示例如下。

- `/versions` -> `/versions/latest/`
- `/tutorial` -> `/tutorial/overview/`

这种方式会先加载页面，然后立即跳转，可能会使辅助技术产生困惑（已播报的内容消失，焦点重置），也会让开发者更难控制。请将其视为备用方案，并尽可能优先使用服务器端重定向或基于 404 的客户端规则。

## 为 AI 智能体提供 Markdown

每个已发布页面都会以两种格式提供：供浏览器使用的 HTML，以及供 AI 智能体和命令行工具使用的 Markdown。其实现分为四层：

### 1. 构建时生成

- `pnpm export` 会在 `next build` 之后运行 `scripts/generate-markdown-pages.ts`。该脚本会遍历 `out/` 中的每个页面，使用 cheerio + turndown 将渲染后的 HTML 转换为 Markdown（通过 worker 线程并行处理），并将结果写入 HTML 同目录下的 `out/<slug>/index.md`。自定义 MDX 组件（`APISection`、`Terminal`、`Tabs` 等）已由 Next.js 渲染为 HTML，因此转换器无需了解这些组件。

- 接着，`scripts/check-markdown-pages.ts` 会作为 CI 检查关卡运行。如果任何 Markdown 文件为空、缺少标题、包含泄漏的 HTML 或 CSS 类名、代码围栏未配对，或者 Markdown 文件数量与 HTML 文件数量不一致，该脚本就会使构建失败。

### 2. 内容协商

`public/_worker.js` 检查每个请求。如果 `Accept` 请求头包含 `text/markdown`，Worker 会将路径重写为 `<pathname>/index.md`，并以 `Content-Type: text/markdown; charset=utf-8` 返回此资源。以 `.md` 结尾的请求也会作为 Markdown 请求处理。其余请求进入常规资源处理流程。

```sh
curl -H "Accept: text/markdown" https://docs.expo.dev/get-started/set-up-your-environment/
```

### 3. 通过 `_redirects` 提供同级 `.md` URL

有些智能体习惯在 URL 后附加 `.md` 以获取 Markdown。`public/_redirects` 中的三条规则支持这种写法。

```
/index.md /index.md 200
/*/index.md /:splat/index.md 200
/*.md /:splat/index.md 200
```

前两条规则会保留每个页面的规范 `index.md` 路径。第三条规则会将 `/<slug>.md` 重写为构建时实际写入的文件 `/<slug>/index.md`。这样，智能体就能通过 `.md` 后缀获取 Markdown 内容，这是 Markdown 文件的常见惯例。

### 4. HTML 中的发现提示

每个页面都会在 `<head>` 中呈现一个发现链接：

```html
<link rel="alternate" type="text/markdown" href="/get-started/set-up-your-environment.md" />
```

`common/routes.ts` 中的 `getMarkdownPath` 会构建此 href，`DocumentationHead.tsx` 则会呈现它。已经获取 HTML 的爬虫可以通过该链接获取 Markdown 版本。

### 总结

单个页面（例如，`/get-started/set-up-your-environment/`）可通过以下四种方式以 Markdown 格式访问：

| 请求                                             | 提供方                         |
| ------------------------------------------------ | ------------------------------ |
| 在规范 URL 上使用 `Accept: text/markdown`        | `_worker.js`                   |
| `/get-started/set-up-your-environment.md`        | `_redirects` 同级规则          |
| `/get-started/set-up-your-environment/index.md`  | 静态资源（规范路径）           |
| 从 HTML 中跟随 `<link rel="alternate">`         | 发现提示                       |

<a id="webmcp-tools"></a>

## WebMCP 工具

[WebMCP](https://github.com/webmachinelearning/webmcp) 允许网页为在浏览器中运行的 AI 智能体提供工具。`ui/components/WebMcpTools/` 中的 `WebMcpTools` 会在每个页面上调用 `document.modelContext.registerTool()` 注册文档工具。不支持 WebMCP 的浏览器会跳过注册。工具定义位于 `ui/components/WebMcpTools/tools.ts`。

| 工具 | 输入 | 功能 | 只读 |
| ------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `search_docs` | `query`，可选 `limit` | 搜索当前 SDK 版本的 Algolia 索引，为每条结果返回标题和路径。 | 是 |
| `get_page_markdown` | 可选 `path`，可选 `section` | 返回页面的 Markdown。省略 `path` 时返回当前页面。提供 `section` 时，仅返回匹配标题下的内容和各自的上级标题。 | 是 |
| `get_page_info` | 可选 `path` | 以 JSON 返回页面的 frontmatter 字段和标题，省略正文。 | 是 |
| `get_site_overview` | 无 | 返回 `/llms.txt`。 | 是 |
| `list_sections` | 可选 `area`，可选 `section` | 省略输入时返回各个侧边栏区域及其分区名称。提供 `area` 时，返回该区域或其中某个分区的页面。 | 是 |
| `read_skill` | `skill_name` | 返回 `/.well-known/agent-skills/index.json` 中所列技能的 `SKILL.md`。 | 是 |
| `ask_docs` | `query` | 向为 Ask AI 提供支持的 Kapa AI 助手提问，返回回答及来源链接。 | 是 |
| `navigate_page` | `path` | 在当前标签页打开文档页面。 | 否 |
| `send_feedback` | `feedback`，可选 `path` | 向页脚反馈表单所用的端点发送页面反馈。智能体只会发送具体且可处理的反馈，例如错误、误导性信息或过时信息。 | 否 |

接受 `path` 的工具支持以 `/` 开头的路径，或以 `https://docs.expo.dev` 开头的完整 URL。它们会在当前站点读取或打开该路径，因此相同的输入可在预览和本地开发环境中使用。发出请求或导航前会拒绝其他源。

每次调用都会通过 `providers/Analytics.tsx` 中的 `reportWebMcpToolCall` 向 Google Analytics 发送 `webmcp_tool_call` 事件。该事件有三个参数，分别是 `webmcp_tool_name`、`webmcp_outcome`（`success`、`invalid_input`、`not_found`、`error` 或 `cancelled`）和 `webmcp_tool_page`（发起调用的页面路径）。`invalid_input` 表示输入未通过检查，例如 schema 或源检查。`not_found` 表示页面、标题、分区或技能不存在。`error` 表示请求失败等其他故障。事件不会包含搜索查询、反馈文字等工具输入，并遵循与其他分析事件相同的 Cookie 同意规则。

## 搜索

我们使用 Algolia 作为文档的主要搜索结果提供方。此功能由 `@expo/styleguide` 库配置，该库提供通用搜索组件，供文档、expo.dev 和 EAS 仪表板使用。

除了搜索查询之外，结果还会根据 `version` 标签进行筛选。此标签代表用户当前所在的位置，并在 `components/DocumentationPage.tsx` 的 head 中设置。

在 `@expo/styleguide` 库中，可以在 `packages/search-ui/src/components/CommandMenu.tsx` 中看到 `facetFilters` 被设为 `[['version:none', 'version:{version}']]`。换言之，这表示搜索所有 `version` 为 `none` 的页面，或当前选定版本的页面。

- 所有无版本页面都使用版本标签 `none`
- 所有有版本的页面都使用 SDK 版本（例如 `v58.0.0` 或 `v57.0.0`）
- 所有 frontmatter 中包含 `hideFromSearch: true` 的页面都没有版本标签

目前，Expo 文档的基础搜索结果会与来自多个来源的其他结果合并，例如：

- EAS 仪表板的手动定义路径，位于 `ui/components/Search/expoEntries.ts`
- React Native 网站的公开 Algolia 索引
- React Native Directory 公共 API，详情请参阅该目录的 [README.md](https://github.com/react-native-community/directory#i-dont-like-your-website-can-i-hit-an-api-instead-and-build-my-own-better-stuff)
- Expo Blog 公共 API

## 特殊情况

花括号不能单独出现，必须加引号：\`{}\` -> `{}`。

## 部署

每次包含文档更改的 PR 合并到 `main` 后，都会通过 GitHub Action 自动部署文档。

## 操作指南

### 内部链接

如果需要从一个 MDX 文件链接到另一个文件，请使用该文件的静态/完整路径（避免使用相对链接）：

- 从 **tutorial/add-navigation.mdx** 链接到 **get-started/create-a-project.mdx**，使用 `/get-started/create-a-project/`
- 从 **guides/environment-variables.mdx** 链接到 **get-started/create-a-project.mdx** 中的“System requirements”标题，使用 `/get-started/create-a-project/#system-requirements`

构建后运行 `pnpm check-internal-links` 脚本，验证所有当前链接（该脚本会扫描 **out** 中导出的站点）。

### 更新最新版 API 参考文档

有两个脚本用于更新新 SDK 版本的文档。每个脚本都有对应的 GitHub 工作流负责执行并创建拉取请求。

- `pnpm sdk-beta --sdk <major>`（**scripts/sdk-release/beta.ts**）准备 Beta 文档，重新生成 `unversioned` API 数据，生成 **pages/versions/vNN.0.0** 参考文档，并在 **package.json** 中设置 `betaVersion`。
- `pnpm sdk-promote --sdk <major>`（**scripts/sdk-release/promote.ts**）将该版本设为最新版。它会设置 **package.json** 中的 `version` 键，移除 `betaVersion`，并更新 **pages/workflow/upgrading-expo-sdk-walkthrough.mdx** 中的 SDK 版本。

文档的最新版本从 **package.json** 的 `version` 键读取。

还要从版本发布说明的博客文章中获取升级说明，并将其放入 **upgrading-expo-sdk-walkthrough.mdx**。

系统通过读取 `versions` 目录确定所有可用版本，并根据 `versions` 的目录结构自动推断路由和导航栏内容。

导航栏由目录结构自动生成，因此各分区中的链接默认按字母顺序排列。若要调整顺序，请在页面的 frontmatter 中设置 `sidebar_order`。

### 更新 API 参考文档

API 参考文档由 TypeScript 源代码生成。

本节介绍如何更新 Expo 包的文档。以下内容将以更新 `expo-constants` 中属性的 TypeDoc 定义为例。

> 如需详细了解 TypeDoc/JSDoc 如何解析注释，请参阅 [**Doc comments in TypeDoc documentation**](https://typedoc.org/documents/Doc_Comments.html)。

<a id="which-data-to-update-and-when"></a>

#### 何时更新哪些数据

`et generate-docs-api-data` 命令（别名 `et gdad`）读取当前检出分支中的软件包 **src** 目录，并为每个软件包在 **public/static/data** 下写入一个 JSON 文件。

| 参考文档 | 数据目录 | 更新方式 |
| ---------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 下一个 SDK（`unversioned`） | **public/static/data/unversioned** | 部署工作流从 `main` 部署时会重新生成数据，生成的文件不会提交。拉取请求预览使用已提交的文件。 |
| 已发布的 SDK（例如 SDK 58） | **public/static/data/v58.0.0** | 工作流不会重新生成这些数据。只有拉取请求提交新的 JSON 文件时才会变更。 |

请遵循以下规则。

- 如果拉取请求修改了软件包的 TSDoc 注释或公开类型，请运行 `et gdad`，并在同一个拉取请求中提交 JSON 文件。文档团队只在 SDK 发布时重新生成所有软件包的数据。
- 文档网站只从 `main` 部署。仅提交到 `sdk-NN` 分支的 JSON 文件不会出现在网站上。
- `--sdk` 选项选择输出目录，源代码始终来自当前检出的分支。
- MDX 页面也按此方式组织。下一个 SDK 的页面在 **pages/versions/unversioned** 下编辑，已发布 SDK 的页面在 **pages/versions/vNN.0.0** 下编辑。

#### 先决条件

继续之前，请确保你：

- 已在本机克隆 [**expo/**](https://github.com/expo/expo) 仓库
- 已[安装 `direnv`](https://direnv.net/docs/installation.html)，并在 **expo/** 仓库根目录运行 `direnv allow`。
- 已完成[**贡献指南中的“下载与设置”**](https://github.com/expo/expo/blob/main/CONTRIBUTING.md#-download-and-setup)所述步骤。
- 可以在本地运行 **expo/docs** 应用（**[本地运行](https://github.com/expo/expo/tree/main/docs#to-run-locally-in-development-mode)**）。
- 可以在本地运行 [`et`（Expotools）](https://github.com/expo/expo/blob/main/tools/README.md) 命令。

确认开发环境已准备就绪后，继续下一节：

#### 步骤 1：更新包的 TypeDoc

- 确定要更新哪个包的文档后，打开终端窗口并导航至该包的目录。例如：

```shell
# Navigate to expo-constants package directory inside expo/ repo
cd expo/packages/expo-constants
```

- 然后，在代码编辑器/IDE 中打开要进行更改/更新的 **.ts** 文件。
- 修改文档。例如，要更新 [`expoConfig` 属性](https://docs.expo.dev/versions/latest/sdk/constants/#nativeconstants)的 TypeDoc 描述，可以执行以下步骤。
  - 在 **src/** 目录中打开 **Constants.types.ts** 文件。
  - 搜索 `expoConfig` 属性。
  - 编辑属性上方的 TSDoc 注释。API 参考会显示该注释的文本。

  ```ts
  /**
   * The description of the property.
   */
  expoConfig: ...
  ```

- `et generate-docs-api-data` 命令直接读取 **src** 目录，无需构建软件包。

#### 步骤 2：将 TypeDoc 更新应用到 expo/docs 仓库

在终端中运行以下命令，为软件包生成 JSON 数据文件。

```shell
# Next SDK: writes docs/public/static/data/unversioned/expo-constants.json
et generate-docs-api-data --packageName expo-constants

# Released SDK: writes docs/public/static/data/v58.0.0/expo-constants.json
et gdad -p expo-constants --sdk 58

# For more information about et command, run: et gdad --help
```

如果是新变更，只更新 `unversioned` 即可。变更会在下一个 SDK 版本中发布。要更新已发布 SDK 的参考文档，请参阅[更新已发布 SDK 的参考文档](#update-the-reference-of-a-released-sdk)。

#### 步骤 3：查看 docs 仓库中的更改

现在，在终端窗口中导航至 **expo/docs** 仓库，并运行命令 `pnpm dev`，查看已应用的更改

- 在浏览器中打开 [http://localhost:3002/](http://localhost:3002/)，然后前往 API 文档查看你所做的更改。请确保在左侧边栏中选择正确的 SDK 版本，以查看相应更改。

<a id="update-the-reference-of-a-released-sdk"></a>

#### 更新已发布 SDK 的参考文档

如果变更在发布后被拣选到 `sdk-NN` 分支，且 `vNN.0.0` 参考文档需要反映这一变更，请按以下步骤操作。SDK 团队决定要拣选哪些变更。

1. 确认代码变更已同时存在于 `main` 和 `sdk-NN` 分支中。
2. 检出 `sdk-NN` 分支并运行 `et gdad -p expo-library --sdk NN`。例如，在 `sdk-58` 分支中运行 `et gdad -p expo-font --sdk 58`。
3. 使用 `git stash` 暂存生成的 **docs/public/static/data/vNN.0.0/expo-library.json** 文件。
4. 从 `main` 创建分支，并通过 `git stash pop` 应用保存的文件。
5. 如果 `unversioned` 参考文档也已过时，请在此分支上运行 `et gdad -p expo-library`。
6. 创建拉取请求时，将目标分支设为 `main`。`sdk-NN` 分支保留 SDK 对应的代码。

#### 提示

<a id="changesets"></a>

##### 变更集

仅更新 TSDoc 注释和生成的 JSON 数据的拉取请求无需变更集。其他仅涉及文档的修改也无需变更集。参阅[记录软件包变更](https://github.com/expo/expo/blob/main/CONTRIBUTING.md#-recording-package-changes)。

##### 使用正确的包名称

有些软件包的文档分布在多个页面上。例如，`expo-sensors` 软件包在 Expo Sensors 参考中有单独的概览页，其余信息位于 `Accelerometer`、`Gyroscope` 和 `Magnetometer` 等组件页面。对于此类软件包，运行 `et` 命令前，请在 [`PACKAGES_MAPPING`](https://github.com/expo/expo/blob/main/tools/src/commands/GenerateDocsAPIData.ts) 中确认包名。

### 将应用配置与 schema 同步

为了呈现 [app config](https://docs.expo.dev/versions/latest/config/app/) 属性表格，我们目前会存储一份适当版本的 schema 本地副本。

如果 schema 已更新，要同步并重写本地副本，请运行 `pnpm schema-sync <SDK version integer>` 或 `pnpm schema-sync unversioned`。

### 添加图像和资源

你可以将图像和资源添加到 **public/static** 目录中。生产和暂存服务器会通过 **static** 提供这些文件。

### 添加视频

- 使用 QuickTime 录制视频
- 安装 `ffmpeg`（`brew install ffmpeg`）
- 运行 `ffmpeg -i your-video-name.mov -vcodec h264 -acodec mp2 your-video-name.mp4` 将视频转换为 mp4。
- 如果视频宽度大于约 1200px，则运行以下命令缩小视频：`ffmpeg -i your-video.mp4 -filter:v scale="1280:trunc(ow/a/2)*2" your-video-smaller.mp4`
- 将视频放入 `public/static/videos` 中的相应位置，并在文档页面的 MDX 中按如下方式使用：

```tsx
import { ContentSpotlight } from '~/ui/components/ContentSpotlight';

// Change the path to point to the relative path to your video from within the `static/videos` directory
<ContentSpotlight file="guides/color-schemes.mp4" />;
```

### 添加 Expo UI 组件预览

要为 `@expo/ui` 组件（Jetpack Compose 和 SwiftUI）编写文档，并使用固定尺寸、适配主题的预览框架，请使用 `ContentSpotlight` 的 `component` 变体。它会呈现带边框的点阵卡片，并根据当前主题在浅色和深色资源之间切换。

```tsx
import { ContentSpotlight } from '~/ui/components/ContentSpotlight';

<ContentSpotlight
  variant="component"
  aspect="landscape"
  src="/static/images/expo-ui/badgedbox/android-light.webp"
  darkSrc="/static/images/expo-ui/badgedbox/android-dark.webp"
  alt="带有数字徽标 5 的邮件图标，以及带有小圆点徽标的 wifi 图标"
/>;
```

| 参数      | 描述                                                                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `variant` | 设置为 `"component"` 以渲染 SDK UI 预览框架。默认值为 `"screenshot"`，会保留其他位置使用的原始点击后打开灯箱的行为。                                   |
| `aspect`  | 当 `variant="component"` 时为**必填**。宽屏预览使用 `"landscape"`（3:2，宽 540px），手机形状的模拟图使用 `"portrait"`（9:16，宽 220px）。                 |
| `src`     | **必填**。浅色主题图片的路径。将资源放在 `/public/static/images/expo-ui/<component>/` 下，并通过 `/static/images/...` 引用。                              |
| `darkSrc` | 可选。深色主题图片的路径。通过 `<picture>` 渲染，并在用户启用深色主题时显示。                                                                              |
| `alt`     | **必填**。为屏幕阅读器描述组件预览的替代文本。                                                                                                            |

要同时显示示例代码和各平台的预览，请使用 `ComponentExample` 组件，并将示例的围栏代码块放在组件内。

```mdx
import { ComponentExample } from '~/ui/components/ComponentExample';

<ComponentExample
  title="SwitchExample.tsx"
  android={{
    src: '/static/images/expo-ui/examples/universal-switch-basic-android-light.webp',
    darkSrc: '/static/images/expo-ui/examples/universal-switch-basic-android-dark.webp',
    alt: 'A switch in the off position',
  }}
  ios={{
    src: '/static/images/expo-ui/examples/universal-switch-basic-ios-light.webp',
    darkSrc: '/static/images/expo-ui/examples/universal-switch-basic-ios-dark.webp',
    alt: 'A switch in the off position',
  }}>

{/* Add the fenced code block of the example here */}

</ComponentExample>
```

### 添加来自 Expo YouTube 频道的视频链接

要引用来自 Expo YouTube 频道的视频，请使用 `VideoBoxLink` 组件。该组件从 `~/ui/components/VideoBoxLink` 导入。

```tsx
import { VideoBoxLink } from '~/ui/components/VideoBoxLink';

<VideoBoxLink videoId="Gk7RHDWsLsQ" title="Required title" description="Required description" />;
```

| 参数        | 描述                                                                                                                                                                                 |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `videoId`   | **必填**。YouTube 视频的 ID。可在视频 URL 中找到。例如，在 `https://www.youtube.com/watch?v=Gk7RHDWsLsQ` 中，ID 是 `Gk7RHDWsLsQ`。 |
| `title` | **必填**。视频标题。 |
| `description` | **必填**。视频描述。 |
| `time` | **可选**。起始时间，单位为秒。通过链接打开视频后会从此时间播放。 |
| `uploadDate` | **可选**。上传日期，格式为 `YYYY-MM-DD`。省略时，组件会根据 `videoId` 查找日期。 |

### 添加代码块

代码块是向文档中添加代码片段的好方法。我们使用常规的代码块 Markdown 语法，并扩展支持代码块标题和其他参数。

<!-- prettier-ignore -->
```mdx
    {/* For plain code block the syntax is unchanged (but we recommend to always add a title to the snippet): */}
    ```js
    // Your code goes in here
    ```

    {/* To add a title, enter it right after the language, in the code block starting line: */}
    ```js myFile.js
    // Your code goes in here
    ```
    ```js Title for a code block
    // Your code goes in here
    ```

    {/* Title and params can be separated by pipe ("|") characters, but they also work for block without a title: */}
    ```js myFile.js|collapseHeight=600
    // Your code goes in here
    ```
    ```js collapseHeight=200
    // Your code goes in here
    ```
```

#### Supported additional params

| Param            | Type   | Description                                                                                                                                                           |
| ---------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `collapseHeight` | number | The custom height that the code block uses to collapse automatically. The default value is `408` and is applied unless the `collapseHeight` param has been specified. |

### Code block variables

Fenced code blocks support dynamic variable substitution using `{{variableName}}` syntax. Variables are replaced with values from the shared SDK compatibility registry at render time, before syntax highlighting runs. This keeps version numbers in code examples accurate without manual updates each SDK release.

**Available variables:**

| Variable                  | Example value | Description                   |
| ------------------------- | ------------- | ----------------------------- |
| `{{iosDeploymentTarget}}` | `16.4`        | Minimum iOS deployment target |
| `{{androidVersion}}`      | `7`           | Minimum Android version       |
| `{{compileSdkVersion}}`   | `37`          | Android compileSdkVersion     |
| `{{targetSdkVersion}}`    | `36`          | Android targetSdkVersion      |
| `{{buildToolsVersion}}`   | `37.0.0`      | Android buildToolsVersion     |
| `{{reactNativeVersion}}`  | `0.88`        | React Native version          |
| `{{reactVersion}}`        | `19.3.0`      | React version                 |
| `{{xcodeVersion}}`        | `26.4`        | Minimum Xcode version         |
| `{{nodeVersion}}`         | `22.13.x`     | Minimum Node.js version       |
| `{{expoSdkVersion}}`      | `58.0.0`      | Expo SDK version              |
| `{{expoSdkMajorVersion}}` | `58`          | Expo SDK major version number |

**Usage in a fenced code block:**

<!-- prettier-ignore -->
```mdx
    ```json package.json
    {
      "dependencies": {
        "expo": "~{{expoSdkVersion}}",
        "react-native": "{{reactNativeVersion}}"
      }
    }
    ```
```

The rendered output will show the resolved values (for example, `"expo": "~58.0.0"`). The copy button also copies the resolved values.

All variables are defined in `common/code-utilities.ts` and sourced from `sdkVersionValues` in `ui/components/SDKTables/utils.ts`, which reads `@expo/sdk-compatibility/data`. To add a new variable, add a new key to the object returned by `buildVariablesForSdk` in `common/code-utilities.ts`.

> [!NOTE]
> These variables only work inside fenced code blocks. For dynamic values in prose text, import `latestSdkVersionValues` from `~/ui/components/SDKTables` and use JSX expressions directly.

### Add inline Snack examples

Snacks are a great way to add instantly-runnable examples to our docs. The [`SnackInline`](/docs/ui/components/Snippet/blocks/SnackInline.tsx) component can be imported to any markdown file, and used like this:

<!-- prettier-ignore -->
```mdx
import { SnackInline } from '~/ui/components/Snippet';

<SnackInline label='My Example Label' dependencies={['array of', 'packages', 'this Snack relies on']}>
    ```js
    // All your code goes in here

    // You can use:
    /* @info Some text goes here */
    const myVariable = SomeCodeThatDoesStuff();
    /* @end */
    // to create hoverable-text, which reveals the text inside of `@info` onHover.

    // You can use:
    /* @hide Content that is still shown, like a preview. */
    Everything in here is hidden in the example Snack until
    you open it in snack.expo.dev
    /* @end */
    // to shorten the length of code block shown in our docs.
    // Hidden code will still be present when opening in Snack or using "Copy" action.
    ```
</SnackInline>
```

### 添加多个代码变体

有时展示同一操作的多种实现方式很有用，例如同时展示使用 React 类组件和函数组件的示例。Tabs 插件适用于这种情况，在 Markdown 文件中的用法如下：

<!-- prettier-ignore -->
```mdx
import { Tabs, Tab } from '~/ui/components/Tabs';

<Tabs>
<Tab label="Add 1 One Way">
    ```js
    addOne = async x => {
      /* @info This text will be shown onHover */
      return x + 1;
      /* @end */
    };
    ```
</Tab>
<Tab label="Add 1 Another Way">
    ```js
    addOne = async x => {
      /* @info This text will be shown onHover */
      return x++;
      /* @end */
    };
    ```
</Tab>
</Tabs>
```

> [!NOTE]
> The components should not be indented or they will not be parsed correctly.

### Exclude pages from DocSearch

To ignore a page from the search result, use `hideFromSearch: true` on that page. This removes the `<meta name="docsearch:version">` tag from that page and filters it from our facet-based search.

Please note that `hideFromSearch` only prevents the page from showing up in the internal docs search (Algolia). The page will still show up in search engine results like Google. To hide a page from search engine results, you need to edit the sitemap that is generated via our Next.js config (**next.config.ts**), which calls **scripts/create-sitemap.js**.

### Exclude pages from the sidebar

The sidebar sections are defined in **constants/navigation.js**. A new page does not appear in the sidebar until you register it in that file.

If you just want to hide a single page from the sidebar, set `hidden: true` in the page metadata.

### Use `Terminal` component for shell commands snippets

Whenever shell commands are used or referred, use `Terminal` component to make the code snippets copy/pasteable. This component can be imported into any markdown file.

#### Supported props

| Option          | Type                              | Description                                                                                                                                                                    |
| --------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cmd`           | `string[]` or an object           | **Required**. Lines to render. Use `$` to mark commands, `#` for comments, and empty strings for spacing.                                                                      |
| `cmdCopy`       | `string`                          | **Optional**. Overrides the auto-generated copy text. Helpful when multiple commands should be chained (for example with `&&`) or when you want to control the copied content. |
| `title`         | `string`                          | **Optional**. Overrides the default header label of "Terminal".                                                                                                                |
| `browserAction` | `{ href: string; label: string }` | **Optional**. Adds a launch button in the header that opens the link in a new tab—ideal for flows that continue in a web UI.                                                   |
| `hideOverflow`  | `boolean`                         | **Optional**. Prevents horizontal scrollbars when you prefer the content to clip instead of scroll.                                                                            |
| `className`     | `string`                          | **Optional**. Additional utility classes for adjusting layout or spacing around the snippet.                                                                                   |

To show a command for each package manager, pass an object to `cmd` with `npm`, `yarn`, `pnpm`, and `bun` keys. Each key takes an array of lines.

```mdx
import { Terminal } from '~/ui/components/Snippet';

{/* For single command and one prop */}

<Terminal cmd={['$ npx expo install package']} />

{/* For multiple commands */}

<Terminal
  cmd={['# Create a new Expo project', '$ npx create-expo-app --template bare-minimum', '']}
  cmdCopy="npx create-expo-app --template bare-minimum"
/>

{/* Clamp long outputs and tweak spacing */}

<Terminal
  className="mt-6"
  hideOverflow
  cmd={[
    '$ npx expo config --json',
    '# Output is trimmed visually because hideOverflow is enabled.',
  ]}
/>

{/* Surface a button that opens related browser flows */}

<Terminal
  title="Deploy website with EAS"
  cmd={['$ npx eas-cli deploy']}
  browserAction={{ href: 'https://expo.dev/eas', label: 'Open in expo.dev' }}
/>
```

### 使用 `Prerequisites` 编写设置检查清单

如果指南要求读者预先准备特定环境或完成前置步骤，请使用 `Prerequisites` 组件包裹相关要求。该组件会将其渲染为可折叠区块，并将每项要求的标题传递给页面标题管理器，以便生成链接。

```mdx
import { Prerequisites, Requirement } from '~/ui/components/Prerequisites';

<Prerequisites>
  <Requirement title="Set up your development environment">
    Make sure your computer is [set up for running an Expo app](/get-started/create-a-project/).
  </Requirement>
  <Requirement title="Install EAS CLI">Run `npm install -g eas-cli` and log in.</Requirement>
</Prerequisites>
```

传入 `open` 可使区块默认展开：

```mdx
<Prerequisites open>...</Prerequisites>
```

### 使用提示框

Markdown 的 `> ...` 引用语法支持五种提示框，各有不同用途。

```md
> 普通提示框，不需要太多关注，但适合添加说明。

> **info** 信息提示框，用于添加说明或提示，需要引起读者注意。

> **warning** 警告提示框，用于警告和弃用消息。

> **error** 错误提示框，用于错误、重大变更或归档内容中的弃用变更。

> **important** 重要提示框，用于呈现有关软件包、服务或工具状态的重要信息。
```

### 手动添加最后更新时间

所有文档页面都会根据文件的 Git 提交历史自动更新最后更新时间。该信息会显示在文档页面页脚中的 **最后更新于……**。

如果需要手动添加日期，请将 `modificationDate` 添加到 **.mdx** 文件的 frontmatter 中。例如：

```mdx
---
modificationDate: April 8th, 2024
{/* Other frontmatter fields */}
---
```

某些页面会使用这种模式手动更新修改日期，例如 [Build server infrastructure](/docs/pages/build-reference/infrastructure.mdx)。更新该页面上的构建镜像详细信息时，请在同一项更改中更新其 `modificationDate`。

> SDK API 参考和 Learn 下的 Tutorials 部分属于不包含或不显示更新时间的文档区域。

### Lint 流程

Lint 流程通过 **scripts/lint.js**（`pnpm lint`）脚本运行四个工具：

- `oxfmt` 用于代码格式化
- `oxlint` 用于代码 lint
- `tsc` 用于类型检查
- `eslint` 仅用于 Tailwind CSS 类、MDX lint 和 ES Lint 规则

#### 通过 oxfmt 格式化

如果代码块使用了 `/* @info Some text goes here */` 或 `/* @hide ... */` 这类内联注释，请务必在代码块前添加 `/* prettier-ignore */` 和 `/* oxfmt-ignore */` 注释，以防止 `oxfmt` 重新格式化代码块并破坏这些注释。

### 在流程指南中使用 Step

对于流程指南，请使用 [`Step`](/docs/ui/components/Step/Step.tsx) 组件：

```mdx
import { Step } from '~/ui/components/Step';

<Step label="1">

This is some text.

</Step>
```
