import { Image, LazyColumn, Row } from '@expo/ui/jetpack-compose';
import {
  background,
  clip,
  fillMaxSize,
  fillMaxWidth,
  height,
  Shapes,
  weight,
} from '@expo/ui/jetpack-compose/modifiers';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PHOTOS, type Collection } from './photos';

const GAP = 6;

export function PhotoGrid({ collection }: { collection: Collection }) {
  const { width } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();
  // Keep enough rows to scroll even in the smaller, 12-photo collections.
  const columns = width >= 720 ? 3 : 2;
  const tileWidth = (width - (columns + 1) * GAP) / columns;
  const photos =
    collection === 'All photos' ? PHOTOS : PHOTOS.filter((p) => p.collection === collection);
  const rows = Array.from({ length: Math.ceil(photos.length / columns) }, (_, i) =>
    photos.slice(i * columns, (i + 1) * columns)
  );

  return (
    <LazyColumn
      modifiers={[fillMaxSize()]}
      contentPadding={{ start: GAP, end: GAP, top, bottom: bottom + 128 }}
      verticalArrangement={{ spacedBy: GAP }}>
      {rows.map((row) => (
        <Row
          key={row[0].uri}
          modifiers={[fillMaxWidth()]}
          horizontalArrangement={{ spacedBy: GAP }}>
          {row.map((photo) => (
            <Image
              key={photo.uri}
              source={{ uri: photo.uri }}
              contentDescription={photo.description}
              contentScale="crop"
              modifiers={[
                weight(1),
                height(tileWidth * 1.25),
                clip(Shapes.RoundedCorner(14)),
                background('#80808026'),
              ]}
            />
          ))}
        </Row>
      ))}
    </LazyColumn>
  );
}
