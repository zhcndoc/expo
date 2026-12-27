import Router from 'next/router';

import { reportWebMcpToolCall, type WebMcpToolCallParams } from '~/providers/Analytics';
import { getVersionFromPath } from '~/providers/page-api-version';
import navigation from '~/public/static/constants/navigation.json' with { type: 'json' };
import { NavigationRoute } from '~/types/common';
import { FEEDBACK_URL } from '~/ui/components/Footer/feedbackUrl';
import { getMarkdownFilePath } from '~/ui/components/MarkdownActions/paths';

import { ToolError } from './ToolError';

type ToolInput = Record<string, unknown>;

type PropertyCheck = {
  type: 'string' | 'integer';
  enum?: readonly string[];
  maxLength?: number;
  minimum?: number;
  maximum?: number;
};

type InputCheckSchema = {
  properties: Record<string, PropertyCheck>;
  required?: readonly string[];
};

type PropertySchema = PropertyCheck & {
  description: string;
};

type InputSchema = {
  type: 'object';
  properties: Record<string, PropertySchema>;
  required?: string[];
  additionalProperties: false;
};

type OutputSchema = { type: 'object'; oneOf: Record<string, unknown>[] };

type ToolResult = string | Record<string, unknown>;

export type WebMcpTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: InputSchema;
  outputSchema?: OutputSchema;
  annotations: {
    readOnlyHint: boolean;
    untrustedContentHint?: boolean;
    consequentialHint?: boolean;
  };
  execute: (input: ToolInput, options: { signal: AbortSignal }) => Promise<ToolResult>;
};

const SEARCH = {
  url: 'https://QEX7PB7D46-dsn.algolia.net/1/indexes/expo/query',
  applicationId: 'QEX7PB7D46',
  searchOnlyApiKey: '6652d26570e8628af4601e1d78ad456b',
  maxQueryBytes: 511,
};

const SKILLS_INDEX_URL = '/.well-known/agent-skills/index.json';
const DOCS_ORIGIN = 'https://docs.expo.dev';
const APP_CONFIG_ROOT_KEY = 'expo';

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
type Heading = {
  level: number;
  text: string;
  line: number;
  indent: number;
  propertyPath?: string;
  isNote?: boolean;
};
type NestedHeading = Heading & { index: number; parents: Heading[] };

class InvalidInputError extends Error {}
class NotFoundError extends ToolError {}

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

function requireText(value: unknown, field: string) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new InvalidInputError(`${field} must be a non-empty string.`);
  }
  return value.trim();
}

function checkValue(name: string, value: unknown, property: PropertyCheck) {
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

function checkInput(input: ToolInput, schema: InputCheckSchema) {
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
  return { error: error instanceof Error ? error.message : String(error) };
}

function errorOutcome(error: unknown) {
  if (error instanceof InvalidInputError) {
    return 'invalid_input';
  }
  return error instanceof NotFoundError ? 'not_found' : 'error';
}

function errorReason(error: unknown) {
  if (error instanceof ToolError) {
    return error.reason;
  }
  if (error instanceof InvalidInputError) {
    return undefined;
  }
  return error instanceof Error ? error.name : typeof error;
}

async function runToolAsync(
  name: ToolName,
  handler: WebMcpTool['execute'],
  input: ToolInput,
  options: { signal: AbortSignal }
) {
  const startPage = window.location.pathname;
  const report = (outcome: WebMcpToolCallParams['webmcp_outcome'], reason?: string) => {
    reportWebMcpToolCall({
      webmcp_tool_name: name,
      webmcp_outcome: outcome,
      webmcp_tool_page: startPage,
      ...(reason && { webmcp_error: reason }),
    });
  };

  try {
    checkInput(input, TOOL_CHECK_SCHEMAS[name]);
    const result = await handler(input, options);
    report('success');
    return result;
  } catch (error) {
    if (options.signal.aborted) {
      report('cancelled');
      throw error;
    }
    report(errorOutcome(error), errorReason(error));
    return errorResult(error);
  }
}

async function fetchTextAsync(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    const message = `Could not read ${url} (HTTP ${response.status}).`;
    const reason = `http_${response.status}`;
    throw response.status === 404
      ? new NotFoundError(message, reason)
      : new ToolError(message, reason);
  }
  return await response.text();
}

async function readPageMarkdownAsync(path: unknown, signal: AbortSignal) {
  const url = toSiteUrl(path);
  const cleanPathname = url.pathname.replace(/\/+$/, '');
  const filePath = cleanPathname.endsWith('.txt')
    ? cleanPathname
    : (getMarkdownFilePath(`${url.pathname}${url.search}`) ?? '/index.md');
  return await fetchTextAsync(filePath, signal);
}

function parseMarkdown(markdown: string) {
  const frontmatter = /^---\n([\S\s]*?)\n---\n/.exec(markdown);
  const lines = markdown.slice(frontmatter?.[0].length ?? 0).split('\n');
  const headings: Heading[] = [];
  let inCodeBlock = false;
  lines.forEach((line, index) => {
    if (/^\s*(```|~~~)/.test(line)) {
      inCodeBlock = !inCodeBlock;
      return;
    }
    if (inCodeBlock) {
      return;
    }
    const heading = /^\s*(#{1,6})\s+(.+?)\s*#*$/.exec(line);
    if (heading) {
      headings.push({
        level: heading[1].length,
        text: heading[2],
        line: index,
        indent: indentOf(line),
      });
      return;
    }
    const current = headings.at(-1);
    if (current && current.propertyPath === undefined) {
      const pathMatch = /•\s*Path:\s*`([^`]+)`/.exec(line);
      const propertyPath = pathMatch ? normalizeHeading(pathMatch[1]) : '';
      if (propertyPath) {
        current.propertyPath = propertyPath;
      }
    }
  });
  return { frontmatter: frontmatter?.[1] ?? '', lines, headings };
}

function indentOf(line: string) {
  return line.length - line.trimStart().length;
}

function listItemEnd(lines: string[], heading: Heading, end: number) {
  const outdented = lines
    .slice(heading.line + 1, end)
    .findIndex(line => line.trim() !== '' && indentOf(line) < heading.indent);
  return outdented === -1 ? end : heading.line + 1 + outdented;
}

function normalizeHeading(text: string) {
  return text.replaceAll('`', '').replace(/\s+/g, ' ').trim().toLowerCase();
}

function nestedPropertyLevel(headings: Heading[]) {
  const levels = headings
    .filter(heading => heading.propertyPath !== undefined)
    .map(heading => heading.level);
  return levels.length > 0 ? Math.min(...levels) : undefined;
}

function isPropertyParent(earlier: Heading, heading: Heading) {
  return Boolean(
    earlier.propertyPath && heading.propertyPath?.startsWith(`${earlier.propertyPath}.`)
  );
}

function withParents(headings: Heading[]): NestedHeading[] {
  const minNestedLevel = nestedPropertyLevel(headings);
  if (minNestedLevel !== undefined) {
    for (const heading of headings) {
      if (
        heading.level >= minNestedLevel &&
        heading.propertyPath === undefined &&
        !isCodeHeading(heading)
      ) {
        heading.isNote = true;
      }
    }
  }
  return headings.map((heading, index) => {
    const parents: Heading[] = [];
    let level = heading.level;
    for (const earlier of headings.slice(0, index).reverse()) {
      if (earlier.isNote) {
        continue;
      }
      if (earlier.level < level || isPropertyParent(earlier, heading)) {
        parents.unshift(earlier);
        level = Math.min(level, earlier.level);
      }
    }
    return { ...heading, index, parents };
  });
}

function isCodeHeading(heading: Heading) {
  return heading.text.startsWith('`');
}

function hasNearestParents(parents: Heading[], keys: string[]) {
  const remaining = [...keys];
  for (const parent of [...parents].reverse()) {
    if (remaining.length === 0) {
      return true;
    }
    if (normalizeHeading(parent.text) === remaining.at(-1)) {
      remaining.pop();
    } else if (isCodeHeading(parent)) {
      return false;
    }
  }
  return remaining.length === 0;
}

function matchPropertyPath(headings: NestedHeading[], wanted: string) {
  const rootIsHeading = headings.some(
    heading => normalizeHeading(heading.text) === APP_CONFIG_ROOT_KEY
  );
  const rootPrefix = `${APP_CONFIG_ROOT_KEY}.`;
  const hasRootPrefix = wanted.startsWith(rootPrefix) && !rootIsHeading;
  const explicitTarget = hasRootPrefix ? wanted.slice(rootPrefix.length) : wanted;
  const explicitMatches = headings.filter(heading => heading.propertyPath === explicitTarget);
  if (explicitMatches.length > 0) {
    return explicitMatches;
  }
  if (hasRootPrefix && !explicitTarget.includes('.')) {
    const minNestedLevel = nestedPropertyLevel(headings);
    if (minNestedLevel !== undefined) {
      return headings.filter(
        heading =>
          heading.level === minNestedLevel - 1 &&
          heading.propertyPath === undefined &&
          normalizeHeading(heading.text) === explicitTarget
      );
    }
  }

  const keys = wanted.split('.');
  const name = keys.pop();
  if (!name || keys.length === 0) {
    return [];
  }
  if (keys[0] === APP_CONFIG_ROOT_KEY && keys.length > 1 && !rootIsHeading) {
    keys.shift();
  }
  return headings.filter(
    heading => normalizeHeading(heading.text) === name && hasNearestParents(heading.parents, keys)
  );
}

function readSections(markdown: string, section: string, pagePath: string) {
  const { lines, headings } = parseMarkdown(markdown);
  const tree = withParents(headings);
  const wanted = normalizeHeading(section);
  const exactMatches = tree.filter(heading => normalizeHeading(heading.text) === wanted);
  const matches = exactMatches.length > 0 ? exactMatches : matchPropertyPath(tree, wanted);
  if (matches.length === 0) {
    throw new NotFoundError(
      `No heading on ${pagePath} matches "${section}". Pass a heading that get_page_info returns for this page.`,
      'heading'
    );
  }
  return matches
    .map(heading => {
      const prefix = heading.propertyPath ? `${heading.propertyPath}.` : null;
      const nextHeadingLine =
        headings
          .slice(heading.index + 1)
          .find(
            next =>
              next.level <= heading.level &&
              (!next.isNote || heading.isNote) &&
              (!prefix || !next.propertyPath?.startsWith(prefix))
          )?.line ?? lines.length;
      const end = listItemEnd(lines, heading, nextHeadingLine);
      return [
        ...heading.parents.map(parent => lines[parent.line]),
        ...lines.slice(heading.line, end),
      ]
        .join('\n')
        .trimEnd();
    })
    .join('\n\n');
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
  return { path: toSiteUrl(path).pathname, ...info };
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
    return {
      areas: NAVIGATION_AREAS.map(name => ({
        area: name,
        sections: sectionsOf(name).map(sectionName),
      })),
    };
  }
  const sections = sectionsOf(area as NavigationArea);
  const matches = sections.filter(node => section === undefined || sectionName(node) === section);
  if (!matches.length) {
    throw new NotFoundError(
      `No section named "${String(section)}" in ${String(area)}. Sections: ${sections.map(sectionName).join(', ')}.`,
      'sidebar_section'
    );
  }
  return {
    pages: matches.flatMap(node =>
      (node.children ?? []).flatMap(child => listPages(child, sectionName(node)))
    ),
  };
}

async function searchDocsAsync(
  { query, limit = 5 }: ToolInput,
  { signal }: { signal: AbortSignal }
) {
  const version = getVersionFromPath(window.location.pathname) ?? 'latest';
  const text = requireText(query, 'query');
  if (new Blob([text]).size > SEARCH.maxQueryBytes) {
    throw new InvalidInputError(
      `query must be at most ${SEARCH.maxQueryBytes} bytes as UTF-8. Shorten it.`
    );
  }
  const params = new URLSearchParams({ query: text, hitsPerPage: String(limit) });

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
    throw new ToolError(`Search failed (HTTP ${response.status}).`, `http_${response.status}`);
  }

  const { hits } = (await response.json()) as { hits: SearchHit[] };
  const results = hits.map(hit => {
    const url = new URL(hit.url);
    return {
      title: Object.values(hit.hierarchy).filter(Boolean).join(' > '),
      path: `${url.pathname}${url.hash}`,
    };
  });
  return { results };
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
    throw new NotFoundError(`No skill named "${name}". Available skills: ${available}.`, 'skill');
  }
  return await fetchTextAsync(toSiteUrl(skill.url).pathname, signal);
}

async function askDocsAsync({ query }: ToolInput, { signal }: { signal: AbortSignal }) {
  const question = requireText(query, 'query');
  const { askKapaAsync } = await import('./askDocs');
  return await askKapaAsync(question, signal);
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
    throw new ToolError(
      `Feedback was not sent (HTTP ${response.status}).`,
      `http_${response.status}`
    );
  }
  const { errors } = (await response.json()) as { errors?: unknown[] };
  if (errors) {
    throw new ToolError(`Feedback was not sent: ${JSON.stringify(errors)}.`, 'feedback_rejected');
  }
  return '反馈已发送给 Expo 文档团队。';
}

type ModelContext = {
  registerTool: (tool: WebMcpTool, options: { signal: AbortSignal }) => Promise<void> | undefined;
  waitForToolsUntil?: (promise: Promise<unknown>) => void;
};

const PATH_CHECK: PropertyCheck = { type: 'string', maxLength: 500 };

export const TOOL_CHECK_SCHEMAS = {
  search_docs: {
    properties: {
      query: { type: 'string', maxLength: 200 },
      limit: { type: 'integer', minimum: 1, maximum: 20 },
    },
    required: ['query'],
  },
  get_page_markdown: {
    properties: {
      path: PATH_CHECK,
      section: { type: 'string', maxLength: 200 },
    },
  },
  get_page_info: {
    properties: { path: PATH_CHECK },
  },
  get_site_overview: {
    properties: {},
  },
  list_sections: {
    properties: {
      area: { type: 'string', enum: NAVIGATION_AREAS },
      section: { type: 'string', maxLength: 100 },
    },
  },
  read_skill: {
    properties: { skill_name: { type: 'string', maxLength: 100 } },
    required: ['skill_name'],
  },
  ask_docs: {
    properties: { query: { type: 'string' } },
    required: ['query'],
  },
  navigate_page: {
    properties: { path: PATH_CHECK },
    required: ['path'],
  },
  send_feedback: {
    properties: {
      feedback: { type: 'string', maxLength: 1000 },
      path: PATH_CHECK,
    },
    required: ['feedback'],
  },
} satisfies Record<string, InputCheckSchema>;

type ToolName = keyof typeof TOOL_CHECK_SCHEMAS;

function resolveHeadReady() {
  const resolve = window.__expoWebMcpReady;
  delete window.__expoWebMcpReady;
  if (typeof resolve === 'function') {
    resolve();
  }
}

function registerSafely(
  name: ToolName,
  signal: AbortSignal,
  register: () => ReturnType<ModelContext['registerTool']>
) {
  const logError = (error: unknown) => {
    if (!signal.aborted) {
      console.error(`Unable to register the WebMCP tool ${name}`, error);
    }
  };
  try {
    return Promise.resolve(register()).catch(logError);
  } catch (error) {
    logError(error);
    return Promise.resolve();
  }
}

export function registerWebMcpTools() {
  const modelContext = (document as Document & { modelContext?: ModelContext }).modelContext;
  if (!modelContext) {
    resolveHeadReady();
    return;
  }

  const controller = new AbortController();
  const { signal } = controller;

  const registrations = [
    registerSafely('search_docs', signal, () =>
      modelContext.registerTool(
        {
          name: 'search_docs',
          title: '搜索 Expo 文档',
          description:
            '搜索 Expo 文档并返回匹配的各个分区，' +
            '其中包含标题和路径。将路径传给 get_page_markdown 可读取详情。',
          inputSchema: {
            type: 'object',
            properties: {
              query: {
                type: 'string',
                maxLength: 200,
                description: '要搜索的内容。',
              },
              limit: { type: 'integer', minimum: 1, maximum: 20, description: '默认为 5。' },
            },
            required: ['query'],
            additionalProperties: false,
          },
          outputSchema: {
            type: 'object',
            oneOf: [
              {
                type: 'object',
                properties: {
                  results: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        title: { type: 'string' },
                        path: { type: 'string', description: '传给 get_page_markdown。' },
                      },
                      required: ['title', 'path'],
                    },
                  },
                },
                required: ['results'],
              },
              {
                type: 'object',
                properties: { error: { type: 'string' } },
                required: ['error'],
                additionalProperties: false,
              },
            ],
          },
          annotations: { readOnlyHint: true },
          execute: (input, options) => runToolAsync('search_docs', searchDocsAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('get_page_markdown', signal, () =>
      modelContext.registerTool(
        {
          name: 'get_page_markdown',
          title: '获取 Expo 文档的 Markdown',
          description:
            '以 Markdown 返回 Expo 文档页面。传入诸如 ' +
            '/get-started/create-a-project/ 的路径，或省略路径以读取当前页面。指定 section 时，' +
            '只返回匹配标题下的内容及其上级标题。',
          inputSchema: {
            type: 'object',
            properties: {
              path: {
                type: 'string',
                maxLength: 500,
                description:
                  'docs.expo.dev 的 URL 或以「/」开头的路径。默认为当前页面。',
              },
              section: {
                type: 'string',
                maxLength: 200,
                description:
                  'get_page_info 返回的标题（例如「安装」），或由英文句点分隔的路径' +
                  '（例如 ios.bundleIdentifier）。匹配时忽略大小写和反引号。',
              },
            },
            additionalProperties: false,
          },
          annotations: { readOnlyHint: true },
          execute: (input, options) =>
            runToolAsync('get_page_markdown', getPageMarkdownAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('get_page_info', signal, () =>
      modelContext.registerTool(
        {
          name: 'get_page_info',
          title: '获取 Expo 文档页面详情',
          description:
            '返回 Expo 文档页面的标题、说明、其他前置元数据与各级标题，' +
            '无需读取页面正文。可用此工具定位章节，' +
            '再使用 get_page_markdown 阅读该页面。',
          inputSchema: {
            type: 'object',
            properties: {
              path: {
                type: 'string',
                maxLength: 500,
                description:
                  'docs.expo.dev 的 URL 或以「/」开头的路径。默认为当前页面。',
              },
            },
            additionalProperties: false,
          },
          outputSchema: {
            type: 'object',
            oneOf: [
              {
                type: 'object',
                properties: {
                  path: { type: 'string' },
                  title: { type: 'string' },
                  description: { type: 'string' },
                  headings: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        level: { type: 'integer' },
                        text: {
                          type: 'string',
                          description: '作为 section 传给 get_page_markdown。',
                        },
                      },
                      required: ['level', 'text'],
                    },
                  },
                },
                required: ['path', 'headings'],
                additionalProperties: { type: 'string' },
              },
              {
                type: 'object',
                properties: { error: { type: 'string' } },
                required: ['error'],
                additionalProperties: false,
              },
            ],
          },
          annotations: { readOnlyHint: true },
          execute: (input, options) =>
            runToolAsync('get_page_info', getPageInfoAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('get_site_overview', signal, () =>
      modelContext.registerTool(
        {
          name: 'get_site_overview',
          title: '获取 Expo 文档概览',
          description:
            '返回 llms.txt，其中包含各 Expo 文档页面的索引和简介。',
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
          annotations: { readOnlyHint: true },
          execute: (input, options) =>
            runToolAsync('get_site_overview', getSiteOverviewAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('list_sections', signal, () =>
      modelContext.registerTool(
        {
          name: 'list_sections',
          title: '列出 Expo 文档分区',
          description:
            '省略输入时，返回 Expo 文档侧边栏的各区域及其分区。' +
            '指定 area 时，返回该区域的页面。如果也传入 section，则只返回此分区内的页面，' +
            '并提供各页面的标题和路径。',
          inputSchema: {
            type: 'object',
            properties: {
              area: {
                type: 'string',
                enum: ['home', 'general', 'eas', 'learn', 'reference', 'preview', 'archive'],
                description: '侧边栏区域。reference 列出当前页面所属 SDK 版本的参考文档。',
              },
              section: {
                type: 'string',
                maxLength: 100,
                description: '省略输入时返回的分区名称。',
              },
            },
            additionalProperties: false,
          },
          outputSchema: {
            type: 'object',
            oneOf: [
              {
                type: 'object',
                properties: {
                  areas: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        area: { type: 'string' },
                        sections: {
                          type: 'array',
                          items: { type: 'string' },
                          description: '可将其作为 section 与此区域一同传入。',
                        },
                      },
                      required: ['area', 'sections'],
                    },
                  },
                },
                required: ['areas'],
              },
              {
                type: 'object',
                properties: {
                  pages: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        section: { type: 'string' },
                        group: { type: 'string' },
                        title: { type: 'string' },
                        path: {
                          type: 'string',
                          description:
                            '仅在以「/」开头时将其传给 get_page_markdown。完整 URL ' +
                            '指向文档站外的页面。',
                        },
                      },
                      required: ['section', 'title', 'path'],
                    },
                  },
                },
                required: ['pages'],
              },
              {
                type: 'object',
                properties: { error: { type: 'string' } },
                required: ['error'],
                additionalProperties: false,
              },
            ],
          },
          annotations: { readOnlyHint: true },
          execute: (input, options) =>
            runToolAsync('list_sections', listSectionsAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('read_skill', signal, () =>
      modelContext.registerTool(
        {
          name: 'read_skill',
          title: '读取 Expo 智能体技能',
          description:
            '返回 /.well-known/agent-skills/index.json 所列 Expo 智能体技能的 SKILL.md，' +
            '例如 expo。',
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
          execute: (input, options) => runToolAsync('read_skill', readSkillAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('ask_docs', signal, () =>
      modelContext.registerTool(
        {
          name: 'ask_docs',
          title: '向 Expo 文档 AI 助手提问',
          description:
            '向 Expo 文档 AI 助手（Kapa）提问，并返回答案和' +
            '来源链接。生成答案可能需要几秒。',
          inputSchema: {
            type: 'object',
            properties: { query: { type: 'string', description: '要提出的问题。' } },
            required: ['query'],
            additionalProperties: false,
          },
          outputSchema: {
            type: 'object',
            oneOf: [
              {
                type: 'object',
                properties: {
                  answer: { type: 'string' },
                  sources: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: { title: { type: 'string' }, url: { type: 'string' } },
                      required: ['title', 'url'],
                    },
                  },
                },
                required: ['answer', 'sources'],
              },
              {
                type: 'object',
                properties: { error: { type: 'string' } },
                required: ['error'],
                additionalProperties: false,
              },
            ],
          },
          annotations: { readOnlyHint: true, untrustedContentHint: true },
          execute: (input, options) => runToolAsync('ask_docs', askDocsAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('navigate_page', signal, () =>
      modelContext.registerTool(
        {
          name: 'navigate_page',
          title: '打开 Expo 文档页面',
          description: '在此标签页打开 Expo 文档页面。',
          inputSchema: {
            type: 'object',
            properties: {
              path: {
                type: 'string',
                maxLength: 500,
                description: 'docs.expo.dev 的 URL 或以「/」开头的路径。',
              },
            },
            required: ['path'],
            additionalProperties: false,
          },
          annotations: { readOnlyHint: false },
          execute: (input, options) =>
            runToolAsync('navigate_page', navigatePageAsync, input, options),
        },
        { signal }
      )
    ),
    registerSafely('send_feedback', signal, () =>
      modelContext.registerTool(
        {
          name: 'send_feedback',
          title: '发送 Expo 文档页面反馈',
          description:
            '向 Expo 文档团队发送针对某个页面的具体反馈，' +
            '例如错误、误导或过期信息，并返回发送确认。',
          inputSchema: {
            type: 'object',
            properties: {
              feedback: {
                type: 'string',
                maxLength: 1000,
                description: '描述具体问题及其上下文，以便采取行动。',
              },
              path: {
                type: 'string',
                maxLength: 500,
                description:
                  'docs.expo.dev 的 URL 或以「/」开头的路径。默认为当前页面。',
              },
            },
            required: ['feedback'],
            additionalProperties: false,
          },
          annotations: { readOnlyHint: false, consequentialHint: true },
          execute: (input, options) =>
            runToolAsync('send_feedback', sendFeedbackAsync, input, options),
        },
        { signal }
      )
    ),
  ];

  const ready = Promise.allSettled(registrations);
  if (typeof modelContext.waitForToolsUntil === 'function') {
    try {
      modelContext.waitForToolsUntil(ready);
    } catch (error) {
      console.error('Unable to signal WebMCP tool readiness', error);
    }
  }
  void ready.finally(resolveHeadReady);

  return () => {
    controller.abort();
    resolveHeadReady();
  };
}
