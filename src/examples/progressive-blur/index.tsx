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

const EDGE_FRACTION = 0.2;

// Scale the blur stops with the tint so both fades end at the same point.
const TOP_STOPS = [
  { fraction: 0, radius: 40 },
  { fraction: EDGE_FRACTION * 0.3, radius: 23 },
  { fraction: EDGE_FRACTION * 0.6, radius: 7 },
  { fraction: EDGE_FRACTION * 0.8, radius: 2 },
  { fraction: EDGE_FRACTION, radius: 0 },
];

// Android 13+. Mirror the stops at the bottom and keep the center sharp.
const EDGE_BLUR = BlurRadiusSpec.verticalGradient([
  ...TOP_STOPS,
  ...TOP_STOPS.map(({ fraction, radius }) => ({ fraction: 1 - fraction, radius })).reverse(),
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
