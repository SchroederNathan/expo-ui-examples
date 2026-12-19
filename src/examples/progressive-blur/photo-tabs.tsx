import GridView from '@expo/material-symbols/grid_view.xml';
import Landscape from '@expo/material-symbols/landscape_2.xml';
import LocationCity from '@expo/material-symbols/location_city.xml';
import Waves from '@expo/material-symbols/waves.xml';
import { Box, Icon, Row } from '@expo/ui/jetpack-compose';
import {
  background,
  clip,
  padding,
  selectable,
  selectableGroup,
  Shapes,
  size,
  tween,
  width,
} from '@expo/ui/jetpack-compose/modifiers';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Collection } from './photos';

const TABS = [
  { label: 'All photos', icon: GridView },
  { label: 'Landscapes', icon: Landscape },
  { label: 'Coasts', icon: Waves },
  { label: 'Cities', icon: LocationCity },
] as const;

type Props = {
  ink: string;
  selected: Collection;
  onSelect: (collection: Collection) => void;
};

export function PhotoTabs({ ink, selected, onSelect }: Props) {
  const { bottom } = useSafeAreaInsets();

  return (
    <Row
      horizontalArrangement="spaceEvenly"
      modifiers={[width(360), padding(0, 0, 0, bottom + 8), selectableGroup()]}>
      {TABS.map(({ label, icon }) => {
        const active = label === selected;
        return (
          <Box
            key={label}
            contentAlignment="center"
            modifiers={[
              size(72, 48),
              clip(Shapes.Circle),
              background(active ? ink + '1a' : 'transparent', {
                animationSpec: tween({ durationMillis: 160 }),
              }),
              selectable(active, () => onSelect(label), 'tab'),
            ]}>
            <Icon
              source={icon}
              size={26}
              tint={active ? ink : ink + '99'}
              contentDescription={label}
            />
          </Box>
        );
      })}
    </Row>
  );
}
