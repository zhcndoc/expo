import { PlanEnterpriseIcon } from '@expo/styleguide-icons/custom/PlanEnterpriseIcon';
import { TerminalSquareIcon } from '@expo/styleguide-icons/outline/TerminalSquareIcon';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

import { useIsHydrated } from '~/common/useIsHydrated';

import { EasCliLogo } from './EasCliLogo';
import { MethodSelectCard } from './MethodSelectCard';

type BuildMethod = 'build-locally' | 'build-with-expo-services' | 'eas-cli-local';

const RENAMED_BUILD_METHODS: Partial<Record<string, BuildMethod>> = {
  'build-with-eas': 'build-with-expo-services',
};

export function BuildMethodForm() {
  const router = useRouter();
  const { query, isReady } = router;
  const renamedMethod =
    typeof query.buildenv === 'string' ? RENAMED_BUILD_METHODS[query.buildenv] : undefined;
  const queryMethod: BuildMethod =
    query.buildenv === 'build-with-expo-services' || query.buildenv === 'eas-cli-local'
      ? query.buildenv
      : 'build-locally';
  const isQueryReady = useIsHydrated() && isReady;
  const method = isQueryReady && !renamedMethod ? queryMethod : null;

  useEffect(
    function replaceRenamedMethod() {
      if (isReady && renamedMethod) {
        void router.replace(
          { query: { ...query, buildenv: renamedMethod }, hash: window.location.hash },
          undefined,
          { shallow: true, scroll: false }
        );
      }
    },
    [renamedMethod, isReady]
  );

  function onRadioChange(method: BuildMethod) {
    const newQuery = { ...query };
    if (method === 'build-locally') {
      delete newQuery.buildenv;
    } else {
      newQuery.buildenv = method;
    }

    void router.push(
      {
        query: newQuery,
      },
      undefined,
      { shallow: true }
    );
  }

  return (
    <div role="group" aria-label="构建方式" className="flex flex-wrap gap-4">
      <MethodSelectCard
        Icon={TerminalSquareIcon}
        title="Build locally"
        description="Compile with Android Studio and Xcode using Expo CLI. No Expo account needed."
        isSelected={method === 'build-locally'}
        onClick={() => {
          onRadioChange('build-locally');
        }}
      />
      <MethodSelectCard
        Icon={PlanEnterpriseIcon}
        title="使用 Expo Build 构建"
        description="在 Expo 服务器上进行云端编译。无需原生构建工具，也可在任意操作系统上创建 iOS 构建。"
        isSelected={method === 'build-with-expo-services'}
        onClick={() => {
          onRadioChange('build-with-expo-services');
        }}
      />
      <MethodSelectCard
        Icon={EasCliLogo}
        title="Build locally with EAS CLI"
        description='使用 "--local" 标志在自己的计算机上运行相同的 Expo Build。Expo Build 仍会管理签名和描述文件。'
        isSelected={method === 'eas-cli-local'}
        onClick={() => {
          onRadioChange('eas-cli-local');
        }}
      />
    </div>
  );
}
