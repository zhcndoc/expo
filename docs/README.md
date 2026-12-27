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

`isNew`、`isAlpha`、`isBeta` 和 `isPreview` 徽标也可用于侧栏分组。在 **constants/navigation.js** 中，将这些值作为 `makeSection` 的选项传入，例如 `makeSection('Section name', [...], { isBeta: true })`。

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

如果 `Accept` 请求头列出的类型均未受本站支持，例如只接受 `application/json`，Worker 会对页面请求返回 `406 Not Acceptable`。响应正文列出页面的 HTML 和 Markdown URL。如果请求方接受 JSON，正文会使用 JSON。未提供 `Accept` 请求头时，返回 HTML。

### 3. 通过 `_redirects` 提供同级 `.md` URL

有些智能体习惯在 URL 后附加 `.md` 以获取 Markdown。`public/_redirects` 中的三条规则支持这种写法。

```
/index.md /index.md 200
/*/index.md /:splat/index.md 200
/*.md /:splat/index.md 200
```

前两条规则保留各页面规范的 `index.md` 路径。第三条将 `/<slug>.md` 重写到构建实际生成的 `/<slug>/index.md`，让智能体可以通过常见的 `.md` 后缀获取 Markdown。当 `.md` URL 返回 404，而且其 HTML 路径在 `_redirects` 中有同源页面重定向时，`public/_worker.js` 会将该跳转映射到目标页面的 `.md` URL。如果构建仍生成被重定向隐藏的页面，例如跳转到较旧 SDK 的 `/versions/latest/` 页面，它的 `.md` URL 不会返回 404，因此需要为其添加显式的 `.md` 规则。

Markdown 文件无法包含 `<link rel="canonical">` 标签，因此 Worker 为每个页面的 `Link: <canonical URL>; rel="canonical"` 副本发送 `.md` 响应头。它从 HTML 页面读取 URL，确保版本页面的 Markdown 与 HTML 指向同一个 `/versions/latest/` URL。没有对应 HTML 的 `.md` 文件，例如用于辅助升级的一对 Markdown 文件，不会获得规范 URL。搜索引擎由此可以识别出这些 Markdown 是原页面的副本。

### 4. HTML 中的发现提示

每个页面都会在 `<head>` 中呈现一个发现链接：

```html
<link rel="alternate" type="text/markdown" href="/get-started/set-up-your-environment.md" />
```

`common/routes.ts` 中的 `getMarkdownPath` 会构建此 href，`DocumentationHead.tsx` 则会呈现它。已经获取 HTML 的爬虫可以通过该链接获取 Markdown 版本。

### 总结

单个页面（例如，`/get-started/set-up-your-environment/`）可通过以下四种方式以 Markdown 格式访问：

| 请求                                             | 提供方                         |
| ------------------------------------------------ | ----------------------------- |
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
| `get_page_info` | 可选的 `path` | 返回页面的前置元数据和标题，不包含正文。 | 是 |
| `get_site_overview` | 无 | 返回 `/llms.txt`。 | 是 |
| `list_sections` | 可选 `area`，可选 `section` | 省略输入时返回各个侧边栏区域及其分区名称。提供 `area` 时，返回该区域或其中某个分区的页面。 | 是 |
| `read_skill` | `skill_name` | 返回 `/.well-known/agent-skills/index.json` 中所列技能的 `SKILL.md`。 | 是 |
| `ask_docs` | `query` | 向为 Ask AI 提供支持的 Kapa AI 助手提问，返回回答及来源链接。 | 是 |
| `navigate_page` | `path` | 在当前标签页打开文档页面。 | 否 |
| `send_feedback` | `feedback`，可选 `path` | 向页脚反馈表单所用的端点发送页面反馈。智能体只会发送具体且可处理的反馈，例如错误、误导性信息或过时信息。 | 否 |

`search_docs`、`get_page_info`、`list_sections` 和 `ask_docs` 声明 `outputSchema`，并返回符合该模式的对象，让智能体知道能向下一个工具传入哪些字段，例如 `path` 和 `headings[].text`。其他工具按 [Chrome 指南](https://developer.chrome.com/docs/ai/webmcp/imperative-api#output_schema_optional)中对范围较窄的读取、操作和导航工具的建议，返回文本而不声明 `outputSchema`。失败时，所有工具都返回 `{ "error": "<message>" }`，因为 Chrome 会将抛出的异常替换为 `OperationError: Tool execution failed.`。每个 `outputSchema` 都使用 MCP 客户端要求的根类型 `"type": "object"`，并把错误对象列为 `oneOf` 的一个分支，使按模式校验结果的智能体也能接受错误结果。

接受 `path` 的工具支持以 `/` 开头的路径，或以 `https://docs.expo.dev` 开头的完整 URL。它们会在当前站点读取或打开该路径，因此相同的输入可在预览和本地开发环境中使用。发出请求或导航前会拒绝其他源。

每次调用都通过 `providers/Analytics.tsx` 中的 `reportWebMcpToolCall` 向 Google Analytics 发送 `webmcp_tool_call` 事件。事件携带 `webmcp_tool_name`、`webmcp_outcome`（`success`、`invalid_input`、`not_found`、`error` 或 `cancelled`）及 `webmcp_tool_page`，即调用开始时的页面路径。结果为 `not_found` 或 `error` 时，还会携带 `webmcp_error`，其中写入固定的原因代码（例如 `http_404`、`heading`、`skill`、`sidebar_section`、`http_500`、`feedback_rejected`、`kapa_timeout` 或 `kapa_error`）或抛出的错误名称（例如 `TypeError`）。`invalid_input` 表示输入未通过模式或工具校验，`not_found` 表示页面、标题、分组或技能不存在，`error` 表示其他故障，例如请求失败。事件不会包含搜索词或反馈文本等工具输入。它与其他分析事件遵循相同的 Cookie 同意规则。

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

<a id="which-data-to-update-and-when"></a>

#### 何时更新哪些数据

公开类型或 [TSDoc 注释](https://typedoc.org/documents/Doc_Comments.html)改变后，需要重新生成展示它的参考文档。没有参考文档使用该类型时，应更新软件包文档。即使 JSON 没有变化，也要检查说明和示例是否反映了行为变化。

1. 在 [pages](./pages/) 中找到页面的 `APISection`。将 `packageName` 字符串或数组中的名称逐个对应到 [`PACKAGES_MAPPING`](../tools/src/commands/GenerateDocsAPIData.ts) 的键。每个键对应一个生成的 JSON 文件。SDK 参考文档以外的页面也可使用这些数据，参见[类型生成参考](./pages/modules/type-generation-reference.mdx)。
2. 查看映射到的源文件及其重新导出的类型。例如，[Expo](../packages/expo/src/Expo.ts) 会重新导出 `expo-modules-core` 的类型。只有映射键与软件包目录相同，且存在 `plugin/tsconfig.json` 时，`plugin/src/index.ts` 的命名导出才会出现在主入口中。
3. 选择受影响的映射键。例如，[Accelerometer](./pages/versions/unversioned/sdk/accelerometer.mdx) 使用 `expo-accelerometer`。`-p` 也会精确匹配映射项中的值。选择 `expo-sensors` 等共享源目录会包含其所有页面。关于 Expo UI，请参阅[组件与修饰符检查清单](../packages/expo-ui/CONTRIBUTING.md#before-opening-a-pr)。

<a id="update-the-next-sdk-reference" />

#### 更新下一版 SDK 参考文档

[设置 Expotools](../CONTRIBUTING.md#set-up-for-development)，并在仓库根目录运行 `et generate-docs-api-data -p <key>`。此示例在修改 [Constants.types.ts](../packages/expo-constants/src/Constants.types.ts) 中 `expoConfig` 的注释后，使用了 `et gdad` 别名。

```sh
et gdad -p expo-constants
```

生成器读取当前检出的源文件。如果通过 `--ignore-scripts` 安装后生成失败，请检查缺少哪些构建产物，并仅构建所需的依赖。[部署工作流](../.github/workflows/docs.yml)会构建 expotools，并在 API 数据缓存未命中时构建 `expo-task-manager`。

未知选择器只会产生警告。检查生成的文件名，并查看 [public/static/data/unversioned](./public/static/data/unversioned/) 中的差异。选择未版本化的 SDK，[在本地预览该页面](#to-run-locally-in-development-mode)。

将相关 JSON 与源文件更改一起提交。[PR 预览](../.github/workflows/docs-pr.yml)使用已提交的数据。多数仅涉及软件包的推送不会触发部署。符合条件的 `main` 构建在缓存未命中时会重新生成未版本化的数据，无需另外提交。

仅修改 TSDoc 与生成的 JSON 时，[无需 changeset](../CONTRIBUTING.md#-recording-package-changes)。

<a id="update-the-reference-of-a-released-sdk"></a>

#### 更新已发布 SDK 的参考文档

对于 SDK 团队挑选到 `sdk-NN` 分支的改动，应从该分支生成已发布的参考文档。`--sdk` 指定输出目录，当前检出分支提供源文件。站点使用已提交到 `main` 的 JSON，工作流不会重新生成已发布 SDK 的数据。

1. 确认代码变更已同时存在于 `main` 和 `sdk-NN` 分支中。
2. 检出 `sdk-NN` 分支并运行 `et gdad -p <key> --sdk NN`。例如，在 `sdk-58` 分支上运行 `et gdad -p expo-font --sdk 58`。
3. 检查 `docs/public/static/data/vNN.0.0/` 下的差异和新增文件。如果有改动，用 `git stash push -u -- <paths>` 仅暂存受影响的文件。
4. 从 `main` 创建分支。只有在上一步创建了暂存记录时，才运行 `git stash pop`。
5. 如果 `unversioned` 参考文档也需要更新，在当前分支运行 `et gdad -p <key>`。
6. 创建拉取请求时，将目标分支设为 `main`。`sdk-NN` 分支保留 SDK 对应的代码。

编辑 `pages/versions/vNN.0.0/` 下已发布的 MDX 页面，并将适用的改动同步到 `pages/versions/unversioned/`。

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
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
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
