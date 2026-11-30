import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import { Switch } from '~/ui/components/Switch';
import { CALLOUT, HEADLINE } from '~/ui/components/Text';

export function BuildEnvironmentSwitch() {
  const router = useRouter();
  const { query, isReady } = router;
  const [buildEnv, setBuildEnv] = useState<'local' | null>(null);

  useEffect(
    function queryDidUpdate() {
      if (isReady) {
        if (query.buildEnv) {
          setBuildEnv(query.buildEnv as 'local');
        }
      }
    },
    [query.buildEnv, isReady]
  );

  function onSwitchChange(isOn: boolean) {
    if (isOn) {
      setBuildEnv(null);

      const _query = query;
      delete _query.buildEnv;
      void router.push(
        {
          query: _query,
        },
        undefined,
        { shallow: true }
      );
    } else {
      setBuildEnv('local');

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
        <Switch onChange={onSwitchChange} value={!buildEnv} />{' '}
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
