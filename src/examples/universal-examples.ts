import BottomPanelOpen from '@expo/material-symbols/bottom_panel_open.xml';
import Tune from '@expo/material-symbols/tune.xml';

import type { UniversalExample } from './registry';
import UniversalSettingsScreen from './universal-settings';
import BottomSheetScreen from './bottom-sheet';

// The web routes can load these demos without importing SwiftUI or Jetpack Compose.
export const UNIVERSAL_EXAMPLES: UniversalExample[] = [
  {
    slug: 'universal-settings',
    title: 'Universal Settings',
    description: 'One tree of universal components — a Form on iOS, a Material 3 list on Android',
    systemImage: 'switch.2',
    platform: 'universal',
    materialIcon: Tune,
    screen: UniversalSettingsScreen,
  },
  {
    slug: 'bottom-sheet',
    title: 'Bottom Sheet',
    description: 'A universal bottom sheet that grows to fit its content',
    systemImage: 'rectangle.bottomhalf.inset.filled',
    platform: 'universal',
    materialIcon: BottomPanelOpen,
    screen: BottomSheetScreen,
  },
];
