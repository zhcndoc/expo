import Router from 'next/router';

import { reportWebMcpToolCall, type WebMcpToolCallParams } from '~/providers/Analytics';
import { getVersionFromPath } from '~/providers/page-api-version';
import navigation from '~/public/static/constants/navigation.json';
import { NavigationRoute } from '~/types/common';
import { FEEDBACK_URL } from '~/ui/components/Footer/feedbackUrl';
import { getMarkdownFilePath } from '~/ui/components/MarkdownActions/paths';

type ToolInput = Record<string, unknown>;

type PropertySchema = {
  type: 'string' | 'integer';
  description: string;
  enum?: string[];
  maxLength?: number;
  minimum?: number;
  maximum?: number;
};

type InputSchema = {
  type: 'object';
  properties: Record<string, PropertySchema>;
  required?: string[];
  additionalProperties: false;
};

export type WebMcpTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: InputSchema;
  annotations: {
    readOnlyHint: boolean;
    untrustedContentHint?: boolean;
    consequentialHint?: boolean;
  };
  execute: (input: ToolInput, options: { signal: AbortSignal }) => Promise<string>;
};

const SEARCH = {
  url: 'https://QEX7PB7D46-dsn.algolia.net/1/indexes/expo/query',
  applicationId: 'QEX7PB7D46',
  searchOnlyApiKey: '6652d26570e8628af4601e1d78ad456b',
};

const SKILLS_INDEX_URL = '/.well-known/agent-skills/index.json';
const DOCS_ORIGIN = 'https://docs.expo.dev';

const NAVIGATION_AREAS = [
  'home',
  'general',
  'eas',
  'learn',
  'reference',
  'preview',
  'archive',
] as const;

type SearchHit = { url: string; hierarchy: Record<string, string | null> };
type SkillsIndex = { skills: { name: string; url: string }[] };
type NavigationArea = (typeof NAVIGATION_AREAS)[number];
type PageEntry = { section: string; group?: string; title: string; path: string };

class InvalidInputError extends Error {}
class NotFoundError extends Error {}

function toSiteUrl(path: unknown) {
  if (typeof path !== 'string' || !(path.startsWith('/') || /^https?:\/\//.test(path))) {
    throw new InvalidInputError('path must be a docs.expo.dev URL or a path that starts with "/".');
  }

  const url = new URL(path, window.location.origin);
  if (url.origin !== window.location.origin && url.origin !== DOCS_ORIGIN) {
    throw new InvalidInputError('path must stay on docs.expo.dev.');
  }

  return new URL(`${url.pathname}${url.search}${url.hash}`, window.location.origin);
}

const SEARCH_QUERY_MAX_LENGTH = 200;
const FEEDBACK_MAX_LENGTH = 1000;
const SECTION_MAX_LENGTH = 200;

function requireText(value: unknown, field: string) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new InvalidInputError(`${field} must be a non-empty string.`);
  }
  return value.trim();
}

function checkValue(name: string, value: unknown, property: PropertySchema) {
  if (property.type === 'string') {
    if (typeof value !== 'string') {
      throw new InvalidInputError(`${name} must be a string.`);
    }
    if (property.enum && !property.enum.includes(value)) {
      throw new InvalidInputError(`${name} must be one of: ${property.enum.join(', ')}.`);
    }
    if (property.maxLength !== undefined && value.length > property.maxLength) {
      throw new InvalidInputError(`${name} must be at most ${property.maxLength} characters.`);
    }
    return;
  }
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    throw new InvalidInputError(`${name} must be an integer.`);
  }
  if (property.minimum !== undefined && value < property.minimum) {
    throw new InvalidInputError(`${name} must be at least ${property.minimum}.`);
  }
  if (property.maximum !== undefined && value > property.maximum) {
    throw new InvalidInputError(`${name} must be at most ${property.maximum}.`);
  }
}

function checkInput(input: ToolInput, schema: InputSchema) {
  const names = Object.keys(schema.properties);
  for (const name of Object.keys(input)) {
    if (!names.includes(name)) {
      throw new InvalidInputError(
        `Unknown argument "${name}". Arguments: ${names.join(', ') || 'none'}.`
      );
    }
  }
  for (const name of schema.required ?? []) {
    if (input[name] === undefined) {
      throw new InvalidInputError(`Missing argument "${name}".`);
    }
  }
  for (const [name, value] of Object.entries(input)) {
    if (value !== undefined) {
      checkValue(name, value, schema.properties[name]);
    }
  }
}

function errorResult(error: unknown) {
  return `Error: ${error instanceof Error ? error.message : String(error)}`;
}

function errorOutcome(error: unknown) {
  if (error instanceof InvalidInputError) {
    return 'invalid_input';
  }
  return error instanceof NotFoundError ? 'not_found' : 'error';
}

function withChecksAndReporting(tool: WebMcpTool): WebMcpTool {
  return {
    ...tool,
    async execute(input, options) {
      const startPage = window.location.pathname;
      const report = (outcome: WebMcpToolCallParams['webmcp_outcome']) => {
        reportWebMcpToolCall({
          webmcp_tool_name: tool.name,
          webmcp_outcome: outcome,
          webmcp_tool_page: startPage,
        });
      };

      try {
        checkInput(input, tool.inputSchema);
        const result = await tool.execute(input, options);
        report('success');
        return result;
      } catch (error) {
        if (options.signal.aborted) {
          report('cancelled');
          throw error;
        }
        report(errorOutcome(error));
        return errorResult(error);
      }
    },
  };
}

async function fetchTextAsync(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    const message = `Could not read ${url} (HTTP ${response.status}).`;
    throw response.status === 404 ? new NotFoundError(message) : new Error(message);
  }
  return await response.text();
}

async function readPageMarkdownAsync(path: unknown, signal: AbortSignal) {
  const url = toSiteUrl(path);
  return await fetchTextAsync(
    getMarkdownFilePath(`${url.pathname}${url.search}`) ?? '/index.md',
    signal
  );
}

function parseMarkdown(markdown: string) {
  const frontmatter = /^---\n([\S\s]*?)\n---\n/.exec(markdown);
  const lines = markdown.slice(frontmatter?.[0].length ?? 0).split('\n');
  const headings: { level: number; text: string; line: number }[] = [];
  let inCodeBlock = false;
  lines.forEach((line, index) => {
    if (/^\s*(```|~~~)/.test(line)) {
      inCodeBlock = !inCodeBlock;
      return;
    }
    const heading = inCodeBlock ? null : /^(#{1,6})\s+(.+?)\s*#*$/.exec(line);
    if (heading) {
      headings.push({ level: heading[1].length, text: heading[2], line: index });
    }
  });
  return { frontmatter: frontmatter?.[1] ?? '', lines, headings };
}

function normalizeHeading(text: string) {
  return text.replaceAll('`', '').replace(/\s+/g, ' ').trim().toLowerCase();
}

function readSections(markdown: string, section: string, pagePath: string) {
  const { lines, headings } = parseMarkdown(markdown);
  const wanted = normalizeHeading(section);
  const sections = headings.flatMap((heading, index) => {
    if (normalizeHeading(heading.text) !== wanted) {
      return [];
    }
    const parentLines: string[] = [];
    let level = heading.level;
    for (const earlier of headings.slice(0, index).reverse()) {
      if (earlier.level < level) {
        parentLines.unshift(lines[earlier.line]);
        level = earlier.level;
      }
    }
    const end =
      headings.slice(index + 1).find(next => next.level <= heading.level)?.line ?? lines.length;
    return [[...parentLines, ...lines.slice(heading.line, end)].join('\n').trimEnd()];
  });
  if (sections.length === 0) {
    throw new NotFoundError(
      `No heading on ${pagePath} matches "${section}". Pass a heading that get_page_info returns for this page.`
    );
  }
  return sections.join('\n\n');
}

async function getPageMarkdownAsync(
  { path = window.location.pathname, section }: ToolInput,
  { signal }: { signal: AbortSignal }
) {
  const heading = section === undefined ? undefined : requireText(section, 'section');
  const markdown = await readPageMarkdownAsync(path, signal);
  return heading === undefined
    ? markdown
    : readSections(markdown, heading, toSiteUrl(path).pathname);
}

function parsePageInfo(markdown: string) {
  const { frontmatter, headings } = parseMarkdown(markdown);
  const details: Record<string, string> = {};
  for (const line of frontmatter.split('\n')) {
    const field = /^([A-Za-z]\w*):\s*(.*)$/.exec(line);
    if (field) {
      details[field[1]] = field[2].replace(/^(["'])(.*)\1$/, '$2');
    }
  }
  return { ...details, headings: headings.map(({ level, text }) => ({ level, text })) };
}

async function getPageInfoAsync(
  { path = window.location.pathname }: ToolInput,
  { signal }: { signal: AbortSignal }
) {
  const info = parsePageInfo(await readPageMarkdownAsync(path, signal));
  return JSON.stringify({ path: toSiteUrl(path).pathname, ...info });
}

function sectionName(section: NavigationRoute) {
  return section.name || 'Top level';
}

function sectionsOf(area: NavigationArea) {
  const version = getVersionFromPath(window.location.pathname) ?? 'latest';
  const routes =
    area === 'reference'
      ? (navigation.reference as Record<string, unknown>)[version]
      : navigation[area];
  return ((routes ?? []) as NavigationRoute[]).filter(route => !route.hidden);
}

function listPages(route: NavigationRoute, section: string, group?: string): PageEntry[] {
  if (route.hidden) {
    return [];
  }
  if (route.type === 'page') {
    return [
      {
        section,
        ...(group && { group }),
        title: route.sidebarTitle ?? route.name,
        path: route.href,
      },
    ];
  }
  return (route.children ?? []).flatMap(child => listPages(child, section, route.name));
}

async function listSectionsAsync({ area, section }: ToolInput) {
  if (area === undefined) {
    return JSON.stringify(
      NAVIGATION_AREAS.map(name => ({ area: name, sections: sectionsOf(name).map(sectionName) }))
    );
  }
  const sections = sectionsOf(area as NavigationArea);
  const matches = sections.filter(node => section === undefined || sectionName(node) === section);
  if (!matches.length) {
    throw new NotFoundError(
      `No section named "${String(section)}" in ${String(area)}. Sections: ${sections.map(sectionName).join(', ')}.`
    );
  }
  return JSON.stringify(
    matches.flatMap(node =>
      (node.children ?? []).flatMap(child => listPages(child, sectionName(node)))
    )
  );
}

async function searchDocsAsync(
  { query, limit = 5 }: ToolInput,
  { signal }: { signal: AbortSignal }
) {
  const version = getVersionFromPath(window.location.pathname) ?? 'latest';
  const params = new URLSearchParams({
    query: requireText(query, 'query'),
    hitsPerPage: String(limit),
  });

  const response = await fetch(SEARCH.url, {
    method: 'POST',
    signal,
    headers: {
      'X-Algolia-Application-Id': SEARCH.applicationId,
      'X-Algolia-API-Key': SEARCH.searchOnlyApiKey,
    },
    body: JSON.stringify({
      params: params.toString(),
      facetFilters: [['version:none', `version:${version}`]],
    }),
  });
  if (!response.ok) {
    throw new Error(`Search failed (HTTP ${response.status}).`);
  }

  const { hits } = (await response.json()) as { hits: SearchHit[] };
  const results = hits.map(hit => {
    const url = new URL(hit.url);
    return {
      title: Object.values(hit.hierarchy).filter(Boolean).join(' > '),
      path: `${url.pathname}${url.hash}`,
    };
  });
  return JSON.stringify(results);
}

async function getSiteOverviewAsync(_input: ToolInput, { signal }: { signal: AbortSignal }) {
  return await fetchTextAsync('/llms.txt', signal);
}

async function readSkillAsync({ skill_name }: ToolInput, { signal }: { signal: AbortSignal }) {
  const name = requireText(skill_name, 'skill_name');
  const index = JSON.parse(await fetchTextAsync(SKILLS_INDEX_URL, signal)) as SkillsIndex;
  const skill = index.skills.find(entry => entry.name === name);
  if (!skill) {
    const available = index.skills.map(entry => entry.name).join(', ');
    throw new NotFoundError(`No skill named "${name}". Available skills: ${available}.`);
  }
  return await fetchTextAsync(toSiteUrl(skill.url).pathname, signal);
}

async function askDocsAsync({ query }: ToolInput, { signal }: { signal: AbortSignal }) {
  const question = requireText(query, 'query');
  const { askKapaAsync } = await import('./askDocs');
  return JSON.stringify(await askKapaAsync(question, signal));
}

async function navigatePageAsync({ path }: ToolInput) {
  const url = toSiteUrl(path);
  const target = `${url.pathname}${url.search}${url.hash}`;
  await Router.push(target);
  return `Opened ${target}.`;
}

async function sendFeedbackAsync(
  { feedback, path = window.location.pathname }: ToolInput,
  { signal }: { signal: AbortSignal }
) {
  const response = await fetch(FEEDBACK_URL, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      feedback: requireText(feedback, 'feedback'),
      url: toSiteUrl(path).pathname,
    }),
  });
  if (!response.ok) {
    throw new Error(`Feedback was not sent (HTTP ${response.status}).`);
  }
  const { errors } = (await response.json()) as { errors?: unknown[] };
  if (errors) {
    throw new Error(`Feedback was not sent: ${JSON.stringify(errors)}.`);
  }
  return 'Feedback sent to the Expo documentation team.';
}

const pathProperty: PropertySchema = {
  type: 'string',
  maxLength: 500,
  description: 'docs.expo.dev 的 URL 或以“/”开头的路径。默认为当前页面。',
};

const toolDefinitions: WebMcpTool[] = [
  {
    name: 'search_docs',
    title: '搜索 Expo 文档',
    description:
      '搜索 Expo 文档，以 JSON 返回匹配分区的标题和路径。将路径传给 get_page_markdown 可读取详情。',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          maxLength: SEARCH_QUERY_MAX_LENGTH,
          description: '要搜索的内容。',
        },
        limit: { type: 'integer', minimum: 1, maximum: 20, description: '默认为 5。' },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: searchDocsAsync,
  },
  {
    name: 'get_page_markdown',
    title: '获取 Expo 文档的 Markdown',
    description:
      '以 Markdown 返回 Expo 文档页面。传入 /get-started/create-a-project/ 等路径，或省略路径以读取当前页面。' +
      '指定 section 时，只返回匹配标题下的内容及各自的上级标题。',
    inputSchema: {
      type: 'object',
      properties: {
        path: pathProperty,
        section: {
          type: 'string',
          maxLength: SECTION_MAX_LENGTH,
          description:
            'get_page_info 返回的标题，例如“安装”。匹配时忽略大小写和反引号。',
        },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: getPageMarkdownAsync,
  },
  {
    name: 'get_page_info',
    title: '获取 Expo 文档页面详情',
    description:
      '以 JSON 返回 Expo 文档页面的标题、描述、其他 frontmatter 字段和各级标题。' +
      '用 get_page_markdown 读取正文前，可用此工具定位章节。',
    inputSchema: {
      type: 'object',
      properties: { path: pathProperty },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: getPageInfoAsync,
  },
  {
    name: 'get_site_overview',
    title: '获取 Expo 文档概览',
    description: '返回 llms.txt，其中包含各 Expo 文档页面的索引和简介。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: getSiteOverviewAsync,
  },
  {
    name: 'list_sections',
    title: '列出 Expo 文档分区',
    description:
      '省略输入时，以 JSON 返回 Expo 文档侧边栏的各区域及其分区名称。' +
      '指定 area 时，返回该区域内各页面的标题和路径。进一步指定 section 可限制到该分区。',
    inputSchema: {
      type: 'object',
      properties: {
        area: {
          type: 'string',
          enum: [...NAVIGATION_AREAS],
          description: '侧边栏区域。reference 会列出当前页面所属 SDK 版本的参考文档。',
        },
        section: {
          type: 'string',
          maxLength: 100,
          description: '省略输入时返回的分区名称。',
        },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: listSectionsAsync,
  },
  {
    name: 'read_skill',
    title: '读取 Expo 智能体技能',
    description:
      '返回 /.well-known/agent-skills/index.json 中所列 Expo 智能体技能的 SKILL.md，例如 expo。',
    inputSchema: {
      type: 'object',
      properties: {
        skill_name: {
          type: 'string',
          maxLength: 100,
          description: '技能名称，例如 expo。',
        },
      },
      required: ['skill_name'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: readSkillAsync,
  },
  {
    name: 'ask_docs',
    title: '向 Expo 文档 AI 助手提问',
    description:
      '向 Expo 文档 AI 助手 Kapa 提问，以 JSON 返回回答和来源链接。生成回答可能需要几秒钟。',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', description: '要提问的问题。' } },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    execute: askDocsAsync,
  },
  {
    name: 'navigate_page',
    title: '打开 Expo 文档页面',
    description: '在当前标签页打开 Expo 文档页面。',
    inputSchema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          maxLength: 500,
          description: 'docs.expo.dev 的 URL 或以“/”开头的路径。',
        },
      },
      required: ['path'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false },
    execute: navigatePageAsync,
  },
  {
    name: 'send_feedback',
    title: '发送 Expo 文档页面反馈',
    description:
      '向 Expo 文档团队发送具体且可处理的页面反馈，例如指出错误、误导性信息或过时信息，' +
      '并返回确认。',
    inputSchema: {
      type: 'object',
      properties: {
        feedback: {
          type: 'string',
          maxLength: FEEDBACK_MAX_LENGTH,
          description: '具体且可处理的问题描述及相关上下文。',
        },
        path: pathProperty,
      },
      required: ['feedback'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, consequentialHint: true },
    execute: sendFeedbackAsync,
  },
];

export const webMcpTools = toolDefinitions.map(withChecksAndReporting);
