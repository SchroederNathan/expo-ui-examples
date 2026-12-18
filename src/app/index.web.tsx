import { FieldGroup, Host, ListItem } from '@expo/ui';
import { Stack, useRouter } from 'expo-router';

import { AVAILABLE_EXAMPLES } from '@/examples/registry';

export default function ExampleList() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: 'Expo UI Examples' }} />
      <Host style={{ flex: 1 }}>
        <FieldGroup>
          <FieldGroup.Section title="Universal">
            {AVAILABLE_EXAMPLES.map(({ slug, title, description }) => (
              <ListItem
                key={slug}
                supportingText={description}
                onPress={() => router.push({ pathname: '/[slug]', params: { slug } })}>
                {title}
              </ListItem>
            ))}
          </FieldGroup.Section>
        </FieldGroup>
      </Host>
    </>
  );
}
