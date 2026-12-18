import { Host } from '@expo/ui';
import { Box, Image } from '@expo/ui/jetpack-compose';
import {
  align,
  background,
  blur,
  BlurRadiusSpec,
  fillMaxHeight,
  fillMaxSize,
  fillMaxWidth,
  rotate,
} from '@expo/ui/jetpack-compose/modifiers';
import { Stack } from 'expo-router';
import { useState } from 'react';
import { useColorScheme } from 'react-native';

import { GalleryHeader } from './gallery-header';
import { PhotoGrid } from './photo-grid';
import { PhotoTabs } from './photo-tabs';
import type { Collection } from './photos';

const EDGE_FRACTION = 0.28;

// Android 13+. Ease the blur radius down to zero before the sharp center.
const EDGE_BLUR = BlurRadiusSpec.verticalGradient([
  { fraction: 0, radius: 40 },
  { fraction: 0.08, radius: 23 },
  { fraction: 0.16, radius: 7 },
  { fraction: 0.22, radius: 2 },
  { fraction: EDGE_FRACTION, radius: 0 },
  { fraction: 1 - EDGE_FRACTION, radius: 0 },
  { fraction: 0.78, radius: 2 },
  { fraction: 0.84, radius: 7 },
  { fraction: 0.92, radius: 23 },
  { fraction: 1, radius: 40 },
]);

export default function ProgressiveBlurScreen() {
  const [collection, setCollection] = useState<Collection>('All photos');
  const dark = useColorScheme() === 'dark';
  const surface = dark ? '#101010' : '#ffffff';
  const ink = dark ? '#ffffff' : '#101010';

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Host style={{ flex: 1 }}>
        <Box contentAlignment="bottomCenter" modifiers={[fillMaxSize(), background(surface)]}>
          {/* Blur the fixed viewport so the photos scroll through the gradient. */}
          <Box modifiers={[fillMaxSize(), blur(EDGE_BLUR)]}>
            <PhotoGrid key={collection} collection={collection} />
          </Box>

          {/* Mirror the same smooth opacity fade at each edge, above the blurred grid. */}
          {(['topCenter', 'bottomCenter'] as const).map((edge) => (
            <Image
              key={edge}
              source={require('./edge-fade.png')}
              contentDescription={null}
              contentScale="fillBounds"
              tint={surface}
              alpha={0.74}
              modifiers={[
                align(edge),
                fillMaxWidth(),
                fillMaxHeight(EDGE_FRACTION),
                rotate(edge === 'topCenter' ? 0 : 180),
              ]}
            />
          ))}
          <GalleryHeader ink={ink} />
          <PhotoTabs ink={ink} selected={collection} onSelect={setCollection} />
        </Box>
      </Host>
    </>
  );
}
