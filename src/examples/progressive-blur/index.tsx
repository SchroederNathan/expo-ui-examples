import { Host } from '@expo/ui';
import { Box } from '@expo/ui/jetpack-compose';
import {
  align,
  background,
  blur,
  BlurRadiusSpec,
  fillMaxSize,
  fillMaxWidth,
  height,
} from '@expo/ui/jetpack-compose/modifiers';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GalleryHeader } from './gallery-header';
import { PhotoGrid } from './photo-grid';
import { PhotoTabs } from './photo-tabs';
import type { Collection } from './photos';

// Android 13+. Fractions run from top to bottom, and radii are in dp.
// Between the two zero-radius stops, the photos stay sharp.
const EDGE_BLUR = BlurRadiusSpec.verticalGradient([
  { fraction: 0, radius: 42 },
  { fraction: 0.2, radius: 0 },
  { fraction: 0.8, radius: 0 },
  { fraction: 1, radius: 42 },
]);

export default function ProgressiveBlurScreen() {
  const [collection, setCollection] = useState<Collection>('All photos');
  const { top, bottom } = useSafeAreaInsets();
  const surface = useColorScheme() === 'dark' ? '#101010' : '#ffffff';

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />
      <Host style={{ flex: 1 }}>
        <Box contentAlignment="bottomCenter" modifiers={[fillMaxSize(), background(surface)]}>
          {/* Blur the fixed viewport so the photos scroll through the gradient. */}
          <Box modifiers={[fillMaxSize(), blur(EDGE_BLUR)]}>
            <PhotoGrid key={collection} collection={collection} />

            {/* Soften the tints with the photos while keeping the header and tabs sharp. */}
            <Box modifiers={[fillMaxWidth(), height(top + 56), background('#00000052')]} />
            <Box
              modifiers={[
                align('bottomCenter'),
                fillMaxWidth(),
                height(bottom + 64),
                background(surface + 'e6'),
              ]}
            />
          </Box>

          <GalleryHeader />
          <PhotoTabs selected={collection} onSelect={setCollection} />
        </Box>
      </Host>
    </>
  );
}
