import BlurLinear from '@expo/material-symbols/blur_linear.xml';
import DevicesFold from '@expo/material-symbols/devices_fold.xml';
import Palette from '@expo/material-symbols/palette.xml';
import ProgressActivity from '@expo/material-symbols/progress_activity.xml';
import ViewCarousel from '@expo/material-symbols/view_carousel.xml';
import type { Href } from 'expo-router';
import type { ComponentType } from 'react';
import { Platform, type ImageSourcePropType } from 'react-native';
import type { SFSymbol } from 'sf-symbols-typescript';

import { UNIVERSAL_EXAMPLES } from './universal-examples';
import AnimatedSymbolsScreen from './animated-symbols';
import NumericTransitionsScreen from './numeric-transitions';
import SwiftChartsScreen from './swift-charts';
import LiquidGlassScreen from './liquid-glass';
import RichTextEditorScreen from './rich-text-editor';
import MaterialYouScreen from './material-you';
import ExpressiveLoadersScreen from './expressive-loaders';
import AppleZoomScreen from './apple-zoom';
import MaterialCarouselScreen from './material-carousel';
import ProgressiveBlurScreen from './progressive-blur';
import MiniPlayerScreen from './mini-player';
import ColorPickerScreen from './color-picker';
import SplitViewScreen from './split-view';
import HingeScreen from './hinge';
import AndroidHingeScreen from './hinge/android';

type BaseExample = {
  slug: string;
  title: string;
  description: string;
  /** Used by the iOS list. Android-only examples never render it. */
  systemImage: SFSymbol;
  screen: ComponentType;
  /**
   * Route the home lists open instead of `/[slug]`, for examples that need
   * their own route files (e.g. a nested layout). `screen` still backs
   * `/[slug]` so direct links keep working.
   */
  href?: Href;
};

type WithMaterialIcon = {
  /** Leading icon for the Android list, imported from `@expo/material-symbols`. */
  materialIcon: ImageSourcePropType;
};

export type AndroidExample = BaseExample & WithMaterialIcon & { platform: 'android' };

/**
 * Built with the universal `@expo/ui` layer — one component tree for both
 * platforms — so it appears in the iOS list and the Android list.
 */
export type UniversalExample = BaseExample & WithMaterialIcon & { platform: 'universal' };

/** Which list the example appears in. `platform` defaults to `'ios'`. */
export type Example = (BaseExample & { platform?: 'ios' }) | AndroidExample | UniversalExample;

export const EXAMPLES: Example[] = [
  {
    slug: 'animated-symbols',
    title: 'Animated Symbols',
    description: 'Tap SF Symbols to play symbolEffect animations',
    systemImage: 'sparkles',
    screen: AnimatedSymbolsScreen,
  },
  {
    slug: 'numeric-transitions',
    title: 'Numeric Transitions',
    description: 'Counter with numericText content transitions',
    systemImage: 'number',
    screen: NumericTransitionsScreen,
  },
  {
    slug: 'swift-charts',
    title: 'Swift Charts',
    description: 'Every native chart type animating on one data set',
    systemImage: 'chart.bar.fill',
    screen: SwiftChartsScreen,
  },
  {
    slug: 'liquid-glass',
    title: 'Liquid Glass',
    description: 'GlassEffectContainer morphing, tints, and glass buttons',
    systemImage: 'drop.fill',
    screen: LiquidGlassScreen,
  },
  {
    slug: 'rich-text-editor',
    title: 'Rich Text Editor',
    description: 'Segmented formatting bar that rides above the keyboard',
    systemImage: 'square.and.pencil',
    screen: RichTextEditorScreen,
  },
  {
    slug: 'apple-zoom',
    title: 'Apple Zoom',
    description: 'Thumbnails that zoom into a full-screen photo with the iOS 18 transition',
    systemImage: 'photo.on.rectangle.angled',
    screen: AppleZoomScreen,
  },
  {
    slug: 'material-you',
    title: 'Material You',
    description: 'Seed a Material 3 palette from a color or the device wallpaper',
    systemImage: 'paintpalette.fill',
    platform: 'android',
    materialIcon: Palette,
    screen: MaterialYouScreen,
  },
  {
    slug: 'expressive-loaders',
    title: 'Expressive Loaders',
    description: 'Morphing loading indicator and wavy progress driven by a fake install',
    systemImage: 'arrow.triangle.2.circlepath',
    platform: 'android',
    materialIcon: ProgressActivity,
    screen: ExpressiveLoadersScreen,
  },
  {
    slug: 'material-carousel',
    title: 'Material 3 Carousel',
    description: 'Hero, multi-browse, and uncontained carousels browsing one photo set',
    systemImage: 'rectangle.stack',
    platform: 'android',
    materialIcon: ViewCarousel,
    screen: MaterialCarouselScreen,
  },
  {
    slug: 'mini-player',
    title: 'Tab Bar Mini Player',
    description:
      'A mini player docked above a liquid-glass tab bar with NativeTabs.BottomAccessory',
    systemImage: 'play.circle.fill',
    screen: MiniPlayerScreen,
    // The demo is its own NativeTabs layout built from real route files, so
    // the list jumps straight into it rather than through a landing screen.
    href: '/mini-player/demo',
  },
  {
    slug: 'color-picker',
    title: 'Color Picker',
    description: 'Native SwiftUI color picker',
    systemImage: 'paintpalette.fill',
    screen: ColorPickerScreen,
  },
  {
    slug: 'split-view',
    title: 'Navigation Split View',
    description:
      'A mail client whose mailboxes, messages, and reader stack on iPhone and spread out on iPad',
    systemImage: 'sidebar.left',
    screen: SplitViewScreen,
  },
  {
    slug: 'hinge',
    title: 'Hinge',
    description: 'Angle, posture, and session stats that adapt as you fold',
    systemImage: 'rectangle.split.2x1',
    screen: HingeScreen,
  },
  {
    slug: 'hinge-android',
    title: 'Hinge',
    description: 'Live fold angle, system posture, and session stats',
    systemImage: 'rectangle.split.2x1',
    platform: 'android',
    materialIcon: DevicesFold,
    screen: AndroidHingeScreen,
  },
  {
    slug: 'progressive-blur',
    title: 'Progressive Blur',
    description: 'Photos blur behind the status and tab bars on Android 13+',
    systemImage: 'photo.stack',
    platform: 'android',
    materialIcon: BlurLinear,
    screen: ProgressiveBlurScreen,
  },
  ...UNIVERSAL_EXAMPLES,
];

export const IOS_EXAMPLES = EXAMPLES.filter((e) => (e.platform ?? 'ios') === 'ios');
export const ANDROID_EXAMPLES = EXAMPLES.filter(
  (e): e is AndroidExample => e.platform === 'android'
);

export { UNIVERSAL_EXAMPLES };

// A deep link must never mount SwiftUI on Android or Compose on iOS.
export const AVAILABLE_EXAMPLES = EXAMPLES.filter(
  (example) => example.platform === 'universal' || (example.platform ?? 'ios') === Platform.OS
);

/** Where the home lists send an example: its own route, or the shared `/[slug]`. */
export function hrefFor(example: Example): Href {
  return example.href ?? { pathname: '/[slug]', params: { slug: example.slug } };
}
