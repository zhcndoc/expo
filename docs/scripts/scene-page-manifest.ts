/**
 * Scene-based pages where query params control client-rendered content.
 * The markdown pipeline uses this manifest to include every variant in one .md file.
 */

export interface SceneVariant {
  heading: string;
  mdxPath: string;
}

export interface ScenePage {
  htmlPath: string;
  variants: SceneVariant[];
  endHeading?: string;
}

const INSTRUCTIONS_DIR = 'scenes/get-started/set-up-your-environment/instructions';
const DEV_BUILDS_INSTRUCTIONS_DIR = 'scenes/develop/development-builds/instructions';

export const SCENE_PAGES: ScenePage[] = [
  {
    htmlPath: 'develop/development-builds/introduction/index.html',
    endHeading: '## 安装开发版本后',
    variants: [
      {
        heading: 'Build locally',
        mdxPath: `${DEV_BUILDS_INSTRUCTIONS_DIR}/build-locally.mdx`,
      },
      {
        heading: '使用 Expo Build 创建开发构建',
        mdxPath: `${DEV_BUILDS_INSTRUCTIONS_DIR}/eas.mdx`,
      },
      {
        heading: 'Create a development build locally with EAS CLI',
        mdxPath: `${DEV_BUILDS_INSTRUCTIONS_DIR}/eas-cli-local.mdx`,
      },
    ],
  },
  {
    htmlPath: 'get-started/set-up-your-environment/index.html',
    variants: [
      {
        heading: 'Android device with Expo Go',
        mdxPath: `${INSTRUCTIONS_DIR}/androidPhysicalExpoGo.mdx`,
      },
      {
        heading: '安装了 Expo Build 开发构建的 Android 设备',
        mdxPath: `${INSTRUCTIONS_DIR}/androidPhysicalDevelopmentBuild.mdx`,
      },
      {
        heading: 'Android device with a development build (local)',
        mdxPath: `${INSTRUCTIONS_DIR}/androidPhysicalDevelopmentBuildLocal.mdx`,
      },
      {
        heading: 'Android Emulator with Expo Go',
        mdxPath: `${INSTRUCTIONS_DIR}/androidSimulatedExpoGo.mdx`,
      },
      {
        heading: '安装了 Expo Build 开发构建的 Android 模拟器',
        mdxPath: `${INSTRUCTIONS_DIR}/androidSimulatedDevelopmentBuild.mdx`,
      },
      {
        heading: 'Android Emulator with a development build (local)',
        mdxPath: `${INSTRUCTIONS_DIR}/androidSimulatedDevelopmentBuildLocal.mdx`,
      },
      {
        heading: 'iOS device with Expo Go',
        mdxPath: `${INSTRUCTIONS_DIR}/iosPhysicalExpoGo.mdx`,
      },
      {
        heading: '安装了 Expo Build 开发构建的 iOS 设备',
        mdxPath: `${INSTRUCTIONS_DIR}/iosPhysicalDevelopmentBuild.mdx`,
      },
      {
        heading: 'iOS device with a development build (local)',
        mdxPath: `${INSTRUCTIONS_DIR}/iosPhysicalDevelopmentBuildLocal.mdx`,
      },
      {
        heading: 'iOS Simulator with Expo Go',
        mdxPath: `${INSTRUCTIONS_DIR}/iosSimulatedExpoGo.mdx`,
      },
      {
        heading: '安装了 Expo Build 开发构建的 iOS 模拟器',
        mdxPath: `${INSTRUCTIONS_DIR}/iosSimulatedDevelopmentBuild.mdx`,
      },
      {
        heading: 'iOS Simulator with a development build (local)',
        mdxPath: `${INSTRUCTIONS_DIR}/iosSimulatedDevelopmentBuildLocal.mdx`,
      },
    ],
  },
];
