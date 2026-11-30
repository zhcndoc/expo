import { type ReactNode } from 'react';

import { CODE } from '~/ui/components/Text';

export type Chapter = {
  title: string;
  slug: string;
  summary: ReactNode;
  nextDescription: string;
};

export type TutorialName = 'GET_STARTED' | 'EAS_TUTORIAL' | 'BUILD_WITH_AI' | 'CICD_TUTORIAL';

export type TutorialTrailer = {
  title: string;
  slug: string;
};

export const GET_STARTED_TUTORIAL_CHAPTERS: Chapter[] = [
  {
    title: 'Chapter 1: Create your first app',
    slug: '/tutorial/create-your-first-app',
    summary:
      "We've successfully created a new Expo project, used React Native core components, and are ready to develop our StickerSmash app.",
    nextDescription:
      'In the next chapter, we will learn how to add a stack and a tab navigator to our app.',
  },
  {
    title: 'Chapter 2: Add navigation',
    slug: '/tutorial/add-navigation',
    summary: "We've successfully added a stack and a tab navigator to our app.",
    nextDescription: "In the next chapter, we'll learn how to build the app's first screen.",
  },
  {
    title: 'Chapter 3: Build a screen',
    slug: '/tutorial/build-a-screen',
    summary:
      "我们使用 Expo Image 和 Expo UI 的原生按钮构建了应用的首个页面。",
    nextDescription:
      "In the next chapter, we'll add the functionality to pick an image from the device's media library.",
  },
  {
    title: 'Chapter 4: Use an image picker',
    slug: '/tutorial/image-picker',
    summary:
      "We've successfully added the functionality to pick an image from the device's media library.",
    nextDescription:
      "In the next chapter, we'll learn how to create an emoji picker modal component.",
  },
  {
    title: 'Chapter 5: Create a modal',
    slug: '/tutorial/create-a-modal',
    summary:
      "我们使用 Expo UI 的底部面板和原生按钮创建了表情符号选择器，并实现了在图片上显示所选表情符号的逻辑。",
    nextDescription:
      "In the next chapter, let's add user interactions with gestures to drag the emoji and scale the size by tapping it.",
  },
  {
    title: 'Chapter 6: Add gestures',
    slug: '/tutorial/gestures',
    summary: "We've successfully implemented pan and tap gestures.",
    nextDescription:
      "In the next chapter, we'll learn how to take a screenshot of the image and the sticker, and save it on the device's library.",
  },
  {
    title: 'Chapter 7: Take a screenshot',
    slug: '/tutorial/screenshot',
    summary: (
      <>
        我们使用 <CODE>react-native-view-shot</CODE> 和{' '}
        <CODE>expo-media-library</CODE> 截取屏幕截图，并将其保存到设备媒体库，
        也可在 Web 上下载。
      </>
    ),
    nextDescription:
      "应用已具备我们计划实现的所有功能。下一章将自定义应用的状态栏、启动画面和应用图标。",
  },
  {
    title: '第 8 章：配置状态栏、启动画面和应用图标',
    slug: '/tutorial/configuration',
    summary:
      'Well done! We built an app that runs on Android, iOS, and the web from the same codebase.',
    nextDescription:
      "The next section of the tutorial will guide you toward resources to learn more about concepts we've covered here and others we have mentioned briefly.",
  },
];

export const EAS_TUTORIAL_INITIAL_CHAPTERS: Chapter[] = [
  {
    title: 'Chapter 1: Configure development build in cloud',
    slug: '/tutorial/eas/configure-development-build',
    summary:
      '我们使用 EAS CLI 初始化并配置了项目，将其关联到 Expo 服务器，并准备了开发构建。',
    nextDescription:
      "In the next chapter, let's create a development build for Android, install it on a device and an emulator, and get it running with the development server.",
  },
  {
    title: 'Chapter 2: Create and run a cloud build for Android',
    slug: '/tutorial/eas/android-development-build',
    summary: (
      <>
        我们使用 Expo Build 创建了开发构建，并在 Android 设备和模拟器上运行，同时了解了
        <strong>.apk</strong> 和 <strong>.aab</strong> 文件格式。
      </>
    ),
    nextDescription:
      '下一章将介绍如何使用 Expo Build 为 iOS 模拟器配置并运行开发构建。',
  },
  {
    title: 'Chapter 3: Create and run a cloud build for iOS Simulator',
    slug: '/tutorial/eas/ios-development-build-for-simulators',
    summary:
      '我们使用 Expo Build 创建了开发构建，并在 iOS 模拟器上运行。',
    nextDescription:
      "In the next chapter, let's create a development build for iOS, install it on a device, and get it running.",
  },
  {
    title: 'Chapter 4: Create and run a cloud build for iOS device',
    slug: '/tutorial/eas/ios-development-build-for-devices',
    summary: '我们使用 Expo Build 创建了开发构建，并在 iOS 设备上运行。',
    nextDescription:
      'In the next chapter, learn how to configure our app config to install multiple app variants on a single device.',
  },
  {
    title: 'Chapter 5: Configure multiple app variants',
    slug: '/tutorial/eas/multiple-app-variants',
    summary: (
      <>
        We successfully created <strong>app.config.js</strong> just for our dynamic configuration
        while leaving static configuration in <strong>app.json</strong> unchanged, added environment
        variables in <strong>eas.json</strong> to configure specific build profile, and learned how
        to start the development server with a custom <strong>package.json</strong> script.
      </>
    ),
    nextDescription:
      'In the next chapter, learn about what are internal distribution builds, why we need them, and how to create them.',
  },
  {
    title: 'Chapter 6: Create and share internal distribution build',
    slug: '/tutorial/eas/internal-distribution-builds',
    summary:
      'We successfully created internal distribution builds for Android and iOS, used ad hoc provisioning for iOS, and installed multiple app variants on the same device.',
    nextDescription:
      'In the next chapter, learn about developer-facing and user-facing app versions and how to manage them automatically.',
  },
  {
    title: 'Chapter 7: Manage different app versions',
    slug: '/tutorial/eas/manage-app-versions',
    summary: (
      <>
        We successfully explored app versioning differences, addressed the importance of unique app
        versions to prevent store rejections, and enabled automated version updates in{' '}
        <strong>eas.json</strong> for production builds.
      </>
    ),
    nextDescription:
      'In the next chapter, learn about the process of creating a production build for Android.',
  },
  {
    title: 'Chapter 8: Create a production build for Android',
    slug: '/tutorial/eas/android-production-build',
    summary: (
      <>
        We successfully created a production-ready Android build, discussed manual and automated
        uploading to Google Play Store using <CODE>eas submit</CODE>, and automated the release
        process with the <CODE>--auto-submit</CODE>.
      </>
    ),
    nextDescription:
      'In the next chapter, learn about the process of creating a production build for iOS.',
  },
  {
    title: 'Chapter 9: Create a production build for iOS',
    slug: '/tutorial/eas/ios-production-build',
    summary: (
      <>
        We successfully created a production-ready iOS build, discussed distribution using
        TestFlight and Apple App Store using <CODE>eas submit</CODE>, and automated the release
        process with the <CODE>--auto-submit</CODE>.
      </>
    ),
    nextDescription:
      '下一章将介绍如何使用 Expo Update 发送 OTA 更新，并与团队分享预览。',
  },
  {
    title: 'Chapter 10: Share previews with your team',
    slug: '/tutorial/eas/team-development',
    summary:
      '我们配置了 Expo Update 来管理和发布跨平台 OTA 更新，并了解了如何获取更新以供审阅。',
    nextDescription:
      'In the next chapter, learn about the process of triggering builds from a GitHub repository.',
  },
  {
    title: 'Chapter 11: Trigger builds from a GitHub repository',
    slug: '/tutorial/eas/using-github',
    summary:
      '我们将 GitHub 账户关联到 Expo，把仓库连接到 Expo Services 项目，并了解了如何使用 GitHub PR 标签自动创建开发构建。',
    nextDescription: '了解接下来如何使用 Expo Services。',
  },
];

export const BUILD_WITH_AI_TUTORIAL_CHAPTERS: Chapter[] = [
  {
    title: 'Chapter 1: Set up your tools',
    slug: '/tutorial/build-with-ai/set-up-your-tools',
    summary:
      'Your toolkit is complete: an AI agent that knows how to build Expo apps, Node.js to power the tooling, and Expo Go on your phone to see the results.',
    nextDescription:
      'In the next chapter, your agent creates a new app and you see it running on your phone.',
  },
  {
    title: 'Chapter 2: Create your first app',
    slug: '/tutorial/build-with-ai/create-your-first-app',
    summary: 'You created an app, ran it on your phone, and changed it with a single prompt.',
    nextDescription:
      "In the next chapter, you'll turn this empty screen into the real thing: navigation tabs, the photo viewer, and an image picker.",
  },
  {
    title: 'Chapter 3: Build the home screen',
    slug: '/tutorial/build-with-ai/build-the-home-screen',
    summary:
      "The app now has navigation, a styled home screen, and a working photo picker. You haven't touched a line of code.",
    nextDescription:
      "In the next chapter, you'll add an emoji picker modal and play with the sticker using gestures.",
  },
  {
    title: 'Chapter 4: Add stickers',
    slug: '/tutorial/build-with-ai/add-stickers',
    summary:
      "Your photo now wears a draggable, resizable emoji sticker. All that's missing is a way to keep your creation.",
    nextDescription:
      "In the next chapter, you'll save the decorated photo to your phone's photo library.",
  },
  {
    title: 'Chapter 5: Save your creation',
    slug: '/tutorial/build-with-ai/save-your-creation',
    summary:
      'StickerSmash is feature-complete: pick a photo, smash a sticker on it, and save the result, on your phone and even in the browser. One chapter to go.',
    nextDescription:
      "In the next chapter, you'll polish the status bar, splash screen, and app icon, and take your next steps.",
  },
  {
    title: 'Chapter 6: Finishing touches',
    slug: '/tutorial/build-with-ai/finishing-touches',
    summary:
      'Congratulations! You built StickerSmash from scratch by directing an AI agent, and polished it with a status bar, splash screen, and app icon.',
    nextDescription:
      'Curious what your agent actually wrote? The Expo tutorial builds the same app, explaining the code one step at a time.',
  },
];

export const CICD_TUTORIAL_CHAPTERS: Chapter[] = [
  {
    title: '第 1 章：第一个 Expo Workflows 作业',
    slug: '/tutorial/cicd/first-workflow',
    summary:
      '我们创建了自定义作业工作流，通过手动和自动方式触发它，使用 needs 和 outputs 串联作业，并在 Expo 仪表盘中验证作业执行结果。',
    nextDescription:
      'In the next chapter, learn how to automate development builds with fingerprinting to skip unnecessary rebuilds.',
  },
  {
    title: 'Chapter 2: Development builds',
    slug: '/tutorial/cicd/development-builds',
    summary:
      'We automated development builds using pre-packaged jobs, added fingerprints to skip unnecessary rebuilds, and integrated unit tests as a custom job before the build pipeline.',
    nextDescription:
      'In the next chapter, learn how to create preview builds with Slack notifications and PR preview updates.',
  },
  {
    title: 'Chapter 3: Preview builds',
    slug: '/tutorial/cicd/preview-builds',
    summary:
      '我们创建了带指纹的预览构建工作流，添加了构建状态的 Slack 通知，并通过 Expo Update 设置 PR 预览，让审阅者无需检出分支即可测试改动。',
    nextDescription:
      '下一章将介绍如何在 Expo Workflows 作业中使用 Maestro 运行端到端测试。',
  },
  {
    title: 'Chapter 4: E2E tests',
    slug: '/tutorial/cicd/e2e-tests',
    summary:
      'We created a Maestro E2E test workflow on development builds for Android and iOS, kept the trigger manual by default, and learned how to use a pull request label trigger for on-demand runs.',
    nextDescription:
      'In the next chapter, learn how to create a production workflow with fingerprinting and OTA updates.',
  },
  {
    title: 'Chapter 5: Production deployments',
    slug: '/tutorial/cicd/production',
    summary:
      '我们创建了由发布分支推送触发的 Android 和 iOS 生产工作流，使用指纹选择原生构建或 OTA 更新，并了解了 Expo Submit 如何自动提交到应用商店。',
    nextDescription:
      'In the next chapter, learn how to switch production deployments from release branches to version tags.',
  },
  {
    title: 'Chapter 6: Tag-based releases',
    slug: '/tutorial/cicd/tag-based-releases',
    summary:
      'We switched the production workflow trigger from a release branch to a Git tag, tested the change by pushing a versioned tag from main, and learned how to gate release candidates with a pre-release tag glob.',
    nextDescription:
      '下一章将介绍如何从工作流将 Web 构建部署到 Expo Hosting。',
  },
  {
    title: 'Chapter 7: Web deployments',
    slug: '/tutorial/cicd/web-deployments',
    summary:
      'We configured the Expo project for static web export, added a deploy job to the preview workflow for non-production web URLs, and added a deploy job with `prod: true` to the production workflow so every release ships the web build with the native release.',
    nextDescription: '了解接下来如何使用 Expo Workflows。',
  },
];

export const TUTORIAL_CHAPTERS: Record<TutorialName, Chapter[]> = {
  GET_STARTED: GET_STARTED_TUTORIAL_CHAPTERS,
  EAS_TUTORIAL: EAS_TUTORIAL_INITIAL_CHAPTERS,
  BUILD_WITH_AI: BUILD_WITH_AI_TUTORIAL_CHAPTERS,
  CICD_TUTORIAL: CICD_TUTORIAL_CHAPTERS,
};

export const TUTORIAL_TRAILERS: Record<TutorialName, TutorialTrailer> = {
  GET_STARTED: { title: 'Learning resources', slug: '/tutorial/follow-up' },
  EAS_TUTORIAL: {
    title: '继续学习 Expo Services',
    slug: '/tutorial/eas/next-steps',
  },
  BUILD_WITH_AI: { title: 'Expo tutorial', slug: '/tutorial/introduction' },
  CICD_TUTORIAL: {
    title: '继续学习 Expo Workflows',
    slug: '/tutorial/cicd/next-steps',
  },
};
