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
import { useState } from 'react';
import { useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PhotoGrid } from './photo-grid';
import { PhotoTabs } from './photo-tabs';
import type { Collection } from './photos';

// Android 13+. Fractions run from top to bottom, and radii are in dp.
// Between the two zero-radius stops, the photos stay sharp.
const EDGE_BLUR = BlurRadiusSpec.verticalGradient([
  { fraction: 0, radius: 34 },
  { fraction: 0.15, radius: 0 },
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
      <Host style={{ flex: 1 }}>
        <Box contentAlignment="bottomCenter" modifiers={[fillMaxSize(), background(surface)]}>
          {/* Blur the fixed viewport so the photos scroll through the gradient. */}
          <Box modifiers={[fillMaxSize(), blur(EDGE_BLUR)]}>
            <PhotoGrid key={collection} collection={collection} />

            {/* The blur also softens the edges of the tints behind the system and tab icons. */}
            <Box modifiers={[fillMaxWidth(), height(top), background(surface + 'bf')]} />
            <Box
              modifiers={[
                align('bottomCenter'),
                fillMaxWidth(),
                height(bottom + 64),
                background(surface + 'e6'),
              ]}
            />
          </Box>

          <PhotoTabs selected={collection} onSelect={setCollection} />
        </Box>
      </Host>
    </>
  );
}
