import { Smartphone02Icon } from '@expo/styleguide-icons/custom/Smartphone02Icon';
import { useEffect, useState } from 'react';

import { BoxLink } from '~/ui/components/BoxLink';

const SIMULATORS_LAUNCH_AT = new Date('2026-11-12T18:00:00Z');

export function SimulatorsLaunchCallout() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(function didMount() {
    setIsLoaded(true);
  }, []);

  if (!isLoaded || new Date() < SIMULATORS_LAUNCH_AT) {
    return null;
  }

  return (
    <BoxLink
      title="新发布：Expo Simulators"
      description="供你和智能体使用的云端 Android 和 iOS 模拟器。无需本地模拟器即可运行构建产物。"
      href="/eas/simulators/get-started/"
      Icon={Smartphone02Icon}
    />
  );
}
