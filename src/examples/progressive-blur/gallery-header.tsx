import More from '@expo/material-symbols/more_horiz.xml';
import Tune from '@expo/material-symbols/tune.xml';
import { Icon, IconButton, Row, Text } from '@expo/ui/jetpack-compose';
import { align, fillMaxWidth, padding, weight } from '@expo/ui/jetpack-compose/modifiers';
import { useFonts } from 'expo-font';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BUTTON_COLORS = { disabledContainerColor: '#00000038', disabledContentColor: '#ffffff' };

export function GalleryHeader() {
  const { top } = useSafeAreaInsets();
  // Google Fonts static instance with opsz 32, wght 700 and ROND 100.
  const [fontLoaded] = useFonts({
    GoogleSansFlexRounded: require('./fonts/google-sans-flex-rounded-bold.ttf'),
  });

  return (
    <Row
      verticalAlignment="center"
      modifiers={[align('topCenter'), fillMaxWidth(), padding(20, top + 4, 12, 0)]}>
      <Text
        color="#ffffff"
        maxLines={1}
        style={{
          fontFamily: fontLoaded ? 'GoogleSansFlexRounded' : 'sansSerif',
          fontSize: 32,
          fontWeight: '700',
          letterSpacing: -0.8,
          shadow: { color: '#00000040', offsetY: 1, blurRadius: 6 },
        }}
        modifiers={[weight(1)]}>
        Gallery
      </Text>
      <IconButton enabled={false} colors={BUTTON_COLORS}>
        <Icon source={Tune} contentDescription="Filters" />
      </IconButton>
      <IconButton enabled={false} colors={BUTTON_COLORS}>
        <Icon source={More} contentDescription="More options" />
      </IconButton>
    </Row>
  );
}
