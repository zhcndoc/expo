import { mergeClasses } from '@expo/styleguide';
import { AppleIcon } from '@expo/styleguide-icons/custom/AppleIcon';
import { GithubIcon } from '@expo/styleguide-icons/custom/GithubIcon';
import { Smartphone02Icon } from '@expo/styleguide-icons/custom/Smartphone02Icon';
import { Cloud01Icon } from '@expo/styleguide-icons/outline/Cloud01Icon';
import { Dataflow03Icon } from '@expo/styleguide-icons/outline/Dataflow03Icon';
import { Users01Icon } from '@expo/styleguide-icons/outline/Users01Icon';
import { Fragment } from 'react';

const PLACE_ICONS = {
  GitHub: [GithubIcon],
  'GitHub Actions': [GithubIcon],
  'GitHub or TestFlight': [GithubIcon, AppleIcon],
  'Expo Workflows': [Dataflow03Icon],
  'Expo Hosting': [Cloud01Icon],
  'Expo Simulators': [Smartphone02Icon],
  'Your team': [Users01Icon],
};

type Stage = {
  place: keyof typeof PLACE_ICONS;
  text: string;
  onExpo?: boolean;
};

const AGENTIC_WORKFLOW_STAGES: Stage[] = [
  {
    place: 'GitHub or TestFlight',
    text: '拉取请求、议题或测试人员反馈启动工作流',
  },
  {
    place: 'Expo Workflows',
    text: '作业查找或构建应用并启动编码智能体',
    onExpo: true,
  },
  {
    place: 'Expo Simulators',
    text: '会话在云端模拟器上运行应用',
    onExpo: true,
  },
  {
    place: 'Expo Simulators',
    text: '智能体使用应用并保存截图和录屏',
    onExpo: true,
  },
  { place: 'GitHub', text: '作业发布测试结论和证据' },
  { place: 'Your team', text: '由人员审阅证据并作出决定' },
];

const ISSUE_TO_PR_STAGES: Stage[] = [
  { place: 'GitHub', text: '由人员给议题添加 agent 标签' },
  { place: 'GitHub Actions', text: 'GitHub Action 启动 Issue to PR 工作流' },
  {
    place: 'Expo Workflows',
    text: '编码智能体修改代码并发起拉取请求',
    onExpo: true,
  },
  {
    place: 'Expo Workflows',
    text: 'Agentic CI 查找或构建应用并启动会话',
    onExpo: true,
  },
  {
    place: 'Expo Simulators',
    text: '编码智能体在云端模拟器上测试改动',
    onExpo: true,
  },
  { place: 'GitHub', text: '由人员审阅结论并合并拉取请求' },
];

const BUG_TRIAGE_STAGES: Stage[] = [
  { place: 'GitHub or TestFlight', text: '通过议题或测试人员反馈收到缺陷报告' },
  {
    place: 'Expo Workflows',
    text: '工作流根据反馈创建议题并查找或构建应用',
    onExpo: true,
  },
  {
    place: 'Expo Simulators',
    text: '编码智能体在云端模拟器上执行报告中的步骤',
    onExpo: true,
  },
  { place: 'GitHub', text: '工作流在议题上发布结论和证据' },
  { place: 'Your team', text: '由人员阅读报告并添加 agent 标签' },
  {
    place: 'Expo Workflows',
    text: 'Issue to PR 提交修复，由 Agentic CI 测试',
    onExpo: true,
  },
];

const QA_SWARM_STAGES: Stage[] = [
  { place: 'Your team', text: '由人员启动 QA Swarm 工作流' },
  {
    place: 'Expo Workflows',
    text: '作业为各平台查找或构建应用',
    onExpo: true,
  },
  {
    place: 'Expo Simulators',
    text: '各分支同时启动各自的云端模拟器',
    onExpo: true,
  },
  {
    place: 'Expo Simulators',
    text: '各分支的编码智能体执行一条测试流程并保存截图',
    onExpo: true,
  },
  {
    place: 'Expo Hosting',
    text: '各分支部署一个证据站点',
    onExpo: true,
  },
  { place: 'Your team', text: '由人员查看包含各分支测试结论的报告' },
];

export function AgenticWorkflowDiagram() {
  return <StageDiagram stages={AGENTIC_WORKFLOW_STAGES} />;
}

export function BugTriageDiagram() {
  return <StageDiagram stages={BUG_TRIAGE_STAGES} />;
}

export function QaSwarmDiagram() {
  return <StageDiagram stages={QA_SWARM_STAGES} />;
}

export function IssueToPrDiagram() {
  return <StageDiagram stages={ISSUE_TO_PR_STAGES} />;
}

function StageDiagram({ stages }: { stages: Stage[] }) {
  const alt = stages
    .map((stage, index) => `${index + 1}. ${stage.text} [${stage.place}]`)
    .join('\n→ ');
  return (
    <div
      className="@container my-5 rounded-3xl border border-default bg-default p-4"
      data-md="diagram"
      data-md-alt={alt}>
      <div className="grid grid-cols-1 gap-3 @lg:grid-cols-2 @2xl:grid-cols-3 @5xl:flex @5xl:gap-2">
        {stages.map((stage, index) => (
          <Fragment key={stage.text}>
            {index > 0 && <Arrow />}
            <div
              className={mergeClasses(
                'relative min-w-0 flex-1 rounded-md border px-2.5 py-2 shadow-xs',
                stage.onExpo ? 'border-info bg-info' : 'border-default bg-subtle'
              )}>
              <span className="absolute -top-2 -left-2 flex size-5 items-center justify-center rounded-full border border-default bg-default text-[10px] font-semibold text-default">
                {index + 1}
              </span>
              <span className="mb-1 block text-center text-[10px] font-semibold tracking-wide text-tertiary uppercase">
                {PLACE_ICONS[stage.place].map((Icon, iconIndex) => (
                  <Icon
                    key={iconIndex}
                    aria-hidden="true"
                    className="-mt-0.5 mr-1 inline icon-xs text-icon-secondary"
                  />
                ))}
                {stage.place}
              </span>
              <p className="text-center text-xs leading-snug text-default">{stage.text}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      className="hidden h-2 w-5 shrink-0 self-center text-icon-secondary @5xl:block"
      viewBox="0 0 20 8"
      aria-hidden="true">
      <path d="M0 4h17M17 4l-4-3M17 4l-4 3" stroke="currentColor" strokeWidth={1.25} fill="none" />
    </svg>
  );
}
