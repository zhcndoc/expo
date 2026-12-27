import { Switch } from '@expo/styleguide';
import { useRouter } from 'next/router';
import React, { useState } from 'react';

import { useIsHydrated } from '~/common/useIsHydrated';
import { CALLOUT, HEADLINE } from '~/ui/components/Text';

export function BuildEnvironmentSwitch() {
  const router = useRouter();
  const { query, isReady } = router;
  const isQueryReady = useIsHydrated() && isReady;
  const [chosenLocalBuild, setChosenLocalBuild] = useState<boolean | null>(null);
  const isLocalBuild = chosenLocalBuild ?? (isQueryReady && Boolean(query.buildEnv));

  function onSwitchChange(isOn: boolean) {
    setChosenLocalBuild(!isOn);
    if (isOn) {
      const { buildEnv: _buildEnv, ...queryWithoutBuildEnv } = query;
      void router.push(
        {
          query: queryWithoutBuildEnv,
        },
        undefined,
        { shallow: true }
      );
    } else {
      void router.push(
        {
          query: {
            ...query,
            buildEnv: 'local',
          },
        },
        undefined,
        { shallow: true }
      );
    }
  }

  return (
    <div className="flex items-start gap-3 rounded-3xl border border-default bg-subtle px-4 py-3">
      <div className="mt-1">
        <Switch
          aria-label="使用 Expo Services 构建"
          onChange={onSwitchChange}
          value={!isLocalBuild}
        />{' '}
      </div>
      <div>
        <HEADLINE>使用 Expo Services 构建</HEADLINE>
        <CALLOUT theme="secondary">
          {' '}
          Expo Build 在云端编译应用，生成可在设备上安装的构建产物。你也可以在自己的计算机上编译应用。
        </CALLOUT>
      </div>
    </div>
  );
}
