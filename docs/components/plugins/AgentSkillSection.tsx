import { usePageMetadata } from '~/providers/page-metadata';
import { Terminal, type PackageManagerCommandSet } from '~/ui/components/Snippet';
import { A, P, CODE } from '~/ui/components/Text';

type AgentSkillSectionProps = {
  packageName?: string;
};

// Pin `@latest` because npm, pnpm, and bun can reuse a cached older version of the CLI.
const getInstallCmd = (packageName: string): PackageManagerCommandSet => ({
  npm: [`$ npx --yes @expo/agent-cli@latest install ${packageName}`],
  yarn: [`$ yarn dlx @expo/agent-cli@latest install ${packageName}`],
  pnpm: [`$ pnpm dlx @expo/agent-cli@latest install ${packageName}`],
  bun: [`$ bunx @expo/agent-cli@latest install ${packageName}`],
});

export function AgentSkillSection(props: AgentSkillSectionProps) {
  const { packageName: metadataPackageName } = usePageMetadata();
  const packageName = props.packageName ?? metadataPackageName ?? '';

  return (
    <>
      <P className="mb-4">
        <CODE>{packageName}</CODE> 附带一个智能体技能，可帮助 AI 编码智能体使用此库。请在项目中安装该库及其技能。已安装该库时，也可以运行以下命令：
      </P>
      <Terminal cmd={getInstallCmd(packageName)} />
      <P>
        有关 Expo 和 Expo Services 的通用技能，请参阅{' '}
        <A href="/skills/">Expo Skills</A>。
      </P>
    </>
  );
}
